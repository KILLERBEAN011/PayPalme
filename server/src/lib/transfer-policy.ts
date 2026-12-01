export function getTransferHoldError(onHold: boolean) {
  return onHold
    ? "Your account is on hold and cannot send money."
    : null;
}
