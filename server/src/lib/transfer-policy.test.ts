import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getTransferHoldError } from "./transfer-policy";

describe("account hold transfer policy", () => {
  it("blocks outgoing transfers for held accounts", () => {
    assert.equal(
      getTransferHoldError(true),
      "Your account is on hold and cannot send money.",
    );
  });

  it("allows outgoing transfers for accounts that are not held", () => {
    assert.equal(getTransferHoldError(false), null);
  });
});
