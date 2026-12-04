import assert from "node:assert/strict";
import test from "node:test";
import {
  cryptoDepositApprovalSchema,
  cryptoAddressSchema,
  cryptoDepositRequestSchema,
} from "./crypto-deposits";

test("crypto deposit validation", async (t) => {
  await t.test("normalizes asset and accepts configurable networks", () => {
    const result = cryptoAddressSchema.safeParse({
      asset: "usdt",
      network: "Network chosen by admin",
      address: "TExamplePublicWalletAddress",
    });

    assert.equal(result.success, true);
    if (result.success) assert.equal(result.data.asset, "USDT");
  });

  await t.test("rejects malformed addresses and asset identifiers", () => {
    assert.equal(
      cryptoAddressSchema.safeParse({
        asset: "USDT<>",
        network: "Tron",
        address: "TExamplePublicWalletAddress",
      }).success,
      false,
    );
    assert.equal(
      cryptoAddressSchema.safeParse({
        asset: "BTC",
        network: "Bitcoin",
        address: "short",
      }).success,
      false,
    );
  });

  await t.test("accepts positive crypto amounts and rejects zero or excess precision", () => {
    const base = {
      addressId: "clxxxxxxxxxxxxxxxxxxxxxxxx",
      transactionHash: "0x1234567890abcdef",
    };
    assert.equal(
      cryptoDepositRequestSchema.safeParse({ ...base, amount: "0.00000001" })
        .success,
      true,
    );
    assert.equal(
      cryptoDepositRequestSchema.safeParse({ ...base, amount: "0" }).success,
      false,
    );
    assert.equal(
      cryptoDepositRequestSchema.safeParse({
        ...base,
        amount: "1.1234567890123456789",
      }).success,
      false,
    );
  });

  await t.test("accepts only positive integer minor-unit credit amounts", () => {
    assert.equal(
      cryptoDepositApprovalSchema.safeParse({ creditAmount: 1250 }).success,
      true,
    );
    assert.equal(
      cryptoDepositApprovalSchema.safeParse({ creditAmount: 0 }).success,
      false,
    );
    assert.equal(
      cryptoDepositApprovalSchema.safeParse({ creditAmount: 1.5 }).success,
      false,
    );
  });
});
