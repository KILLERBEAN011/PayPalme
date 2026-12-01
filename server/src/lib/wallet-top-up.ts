export const MAX_WALLET_BALANCE = 2_147_483_647;

export type TopUpValidationError =
  | "INVALID_AMOUNT"
  | "BALANCE_LIMIT_REACHED";

export function getTopUpValidationError(
  currentBalance: number,
  amount: number,
): TopUpValidationError | null {
  if (
    !Number.isSafeInteger(currentBalance) ||
    currentBalance < 0 ||
    !Number.isSafeInteger(amount) ||
    amount <= 0
  ) {
    return "INVALID_AMOUNT";
  }

  if (amount > MAX_WALLET_BALANCE - currentBalance) {
    return "BALANCE_LIMIT_REACHED";
  }

  return null;
}
