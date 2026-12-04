import { z } from "zod";

const positiveCryptoAmount = z
  .string()
  .trim()
  .max(50)
  .regex(/^(?:0|[1-9]\d*)(?:\.\d{1,18})?$/)
  .refine((value) => /[1-9]/.test(value), "Amount must be greater than zero");

export const cryptoAddressSchema = z.object({
  asset: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z0-9]{2,12}$/),
  network: z.string().trim().min(2).max(80),
  address: z.string().trim().min(8).max(250),
  enabled: z.boolean().default(true),
});

export const cryptoDepositRequestSchema = z.object({
  addressId: z.string().cuid(),
  amount: positiveCryptoAmount,
  transactionHash: z.string().trim().min(10).max(200),
});

export const cryptoDepositApprovalSchema = z.object({
  creditAmount: z.number().int().positive().max(2_147_483_647),
});
