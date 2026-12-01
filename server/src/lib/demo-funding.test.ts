import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  ADMIN_DEMO_BALANCE_CENTS,
  getAdminFundingUpdate,
  getInitialWalletData,
} from "./demo-funding";

describe("demo wallet funding", () => {
  it("starts regular signups at zero", () => {
    assert.deepEqual(getInitialWalletData("USER"), {
      balance: 0,
      currency: "USD",
      adminFundingGranted: false,
    });
  });

  it("funds a new admin once with $100,000", () => {
    assert.deepEqual(getInitialWalletData("ADMIN"), {
      balance: 10_000_000,
      currency: "USD",
      adminFundingGranted: true,
    });
    assert.equal(ADMIN_DEMO_BALANCE_CENTS, 10_000_000);
  });

  it("does not grant admin funds again after the one-time grant", () => {
    assert.deepEqual(getAdminFundingUpdate(false), {
      balance: 10_000_000,
      currency: "USD",
      adminFundingGranted: true,
    });
    assert.equal(getAdminFundingUpdate(true), null);
  });
});
