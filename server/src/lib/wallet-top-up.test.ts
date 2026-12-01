import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  getTopUpValidationError,
  MAX_WALLET_BALANCE,
} from "./wallet-top-up";

describe("admin wallet top-up validation", () => {
  it("allows a positive top-up that fits the wallet balance", () => {
    assert.equal(getTopUpValidationError(0, 100_000), null);
    assert.equal(getTopUpValidationError(100, 50), null);
  });

  it("rejects zero, negative, and unsafe amounts", () => {
    assert.equal(getTopUpValidationError(0, 0), "INVALID_AMOUNT");
    assert.equal(getTopUpValidationError(0, -1), "INVALID_AMOUNT");
    assert.equal(
      getTopUpValidationError(0, Number.MAX_SAFE_INTEGER + 1),
      "INVALID_AMOUNT",
    );
  });

  it("rejects a top-up that would exceed the integer wallet limit", () => {
    assert.equal(
      getTopUpValidationError(MAX_WALLET_BALANCE - 1, 2),
      "BALANCE_LIMIT_REACHED",
    );
  });
});
