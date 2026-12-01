import { Router } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import {
  getTopUpValidationError,
  MAX_WALLET_BALANCE,
} from "../lib/wallet-top-up";
import { AuthRequest, requireAuth } from "../middleware/auth";

const router = Router();

router.use(requireAuth);
router.use(async (req: AuthRequest, res, next) => {
  if (!req.userId) return res.status(401).json({ error: "Not authenticated" });

  try {
    const user = await prisma.user.findUnique({
      where: { id: req.userId },
      select: { role: true },
    });
    if (user?.role !== "ADMIN") {
      return res.status(403).json({ error: "Admin access required" });
    }
    return next();
  } catch (error) {
    return next(error);
  }
});

const emailSchema = z.string().trim().email();

class AdminActionError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

const topUpSchema = z.object({
  amount: z.number().int().positive().max(MAX_WALLET_BALANCE),
});

router.post("/wallet/top-up", async (req: AuthRequest, res) => {
  const parsed = topUpSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Enter a valid top-up amount" });
  }
  if (!req.userId) return res.status(401).json({ error: "Not authenticated" });

  const adminId = req.userId;
  const { amount } = parsed.data;

  try {
    const transaction = await prisma.$transaction(async (tx) => {
      const wallet = await tx.wallet.findUnique({
        where: { userId: adminId },
      });
      if (!wallet) {
        throw new AdminActionError("Admin wallet not found", 404);
      }

      const validationError = getTopUpValidationError(wallet.balance, amount);
      if (validationError === "INVALID_AMOUNT") {
        throw new AdminActionError("Enter a valid top-up amount", 400);
      }
      if (validationError === "BALANCE_LIMIT_REACHED") {
        throw new AdminActionError(
          "This top-up would exceed the maximum wallet balance",
          409,
        );
      }

      const credit = await tx.wallet.updateMany({
        where: {
          userId: adminId,
          balance: { lte: MAX_WALLET_BALANCE - amount },
        },
        data: { balance: { increment: amount } },
      });
      if (credit.count !== 1) {
        throw new AdminActionError(
          "Wallet balance changed; refresh and try again",
          409,
        );
      }

      return tx.transaction.create({
        data: {
          senderId: adminId,
          receiverId: adminId,
          amount,
          currency: wallet.currency,
          type: "TOP_UP",
          note: "Admin demo balance top-up",
        },
        include: {
          sender: { select: { id: true, name: true, email: true } },
          receiver: { select: { id: true, name: true, email: true } },
        },
      });
    }, { timeout: 15_000 });

    return res.status(201).json(transaction);
  } catch (error) {
    if (error instanceof AdminActionError) {
      return res.status(error.status).json({ error: error.message });
    }
    throw error;
  }
});

router.get("/users", async (req: AuthRequest, res) => {
  const parsedEmail = emailSchema.safeParse(req.query.email);
  if (!parsedEmail.success) {
    return res.status(400).json({ error: "Enter a valid account email" });
  }

  const user = await prisma.user.findUnique({
    where: { email: parsedEmail.data.toLowerCase() },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      onHold: true,
      holdMessage: true,
      wallet: {
        select: { balance: true, currency: true },
      },
    },
  });
  if (!user) return res.status(404).json({ error: "No account found for that email" });
  return res.json(user);
});

const holdSchema = z.object({
  onHold: z.boolean(),
  message: z.string().trim().max(250).optional(),
});

router.patch("/users/:userId/hold", async (req: AuthRequest, res) => {
  if (!req.userId) return res.status(401).json({ error: "Not authenticated" });
  const userId = req.params.userId;
  if (typeof userId !== "string") {
    return res.status(400).json({ error: "Invalid account identifier" });
  }
  const parsed = holdSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid account hold information" });
  }

  const target = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true },
  });
  if (!target) return res.status(404).json({ error: "Account not found" });

  const user = await prisma.user.update({
    where: { id: target.id },
    data: {
      onHold: parsed.data.onHold,
      holdMessage: parsed.data.onHold ? parsed.data.message || null : null,
      holdUpdatedAt: new Date(),
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      onHold: true,
      holdMessage: true,
      wallet: {
        select: { balance: true, currency: true },
      },
    },
  });
  return res.json(user);
});

export default router;
