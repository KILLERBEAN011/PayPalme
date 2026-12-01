export const ADMIN_DEMO_BALANCE_CENTS = 10_000_000;

export type AccountRole = "USER" | "ADMIN";

export function getInitialWalletData(role: AccountRole) {
  const isAdmin = role === "ADMIN";
  return {
    balance: isAdmin ? ADMIN_DEMO_BALANCE_CENTS : 0,
    currency: "USD",
    adminFundingGranted: isAdmin,
  };
}

export function getAdminFundingUpdate(alreadyGranted: boolean) {
  if (alreadyGranted) return null;
  return {
    balance: ADMIN_DEMO_BALANCE_CENTS,
    currency: "USD",
    adminFundingGranted: true,
  };
}
