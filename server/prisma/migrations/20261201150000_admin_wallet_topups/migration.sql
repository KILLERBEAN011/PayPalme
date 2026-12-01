CREATE TYPE "TransactionType" AS ENUM ('TRANSFER', 'TOP_UP');

ALTER TABLE "Transaction"
ADD COLUMN "type" "TransactionType" NOT NULL DEFAULT 'TRANSFER';
