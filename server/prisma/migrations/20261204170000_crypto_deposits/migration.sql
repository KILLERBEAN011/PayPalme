ALTER TYPE "TransactionType" ADD VALUE 'CRYPTO_DEPOSIT';

CREATE TYPE "CryptoDepositStatus" AS ENUM ('PENDING', 'CONFIRMED', 'REJECTED');

CREATE TABLE "CryptoDepositAddress" (
    "id" TEXT NOT NULL,
    "asset" VARCHAR(12) NOT NULL,
    "network" VARCHAR(80) NOT NULL,
    "address" VARCHAR(250) NOT NULL,
    "enabled" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CryptoDepositAddress_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "CryptoDeposit" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "asset" VARCHAR(12) NOT NULL,
    "network" VARCHAR(80) NOT NULL,
    "depositAddress" VARCHAR(250) NOT NULL,
    "amount" VARCHAR(50) NOT NULL,
    "transactionHash" VARCHAR(200) NOT NULL,
    "status" "CryptoDepositStatus" NOT NULL DEFAULT 'PENDING',
    "creditedAmount" INTEGER,
    "creditedCurrency" VARCHAR(3),
    "reviewedById" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "reviewedAt" TIMESTAMP(3),

    CONSTRAINT "CryptoDeposit_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "CryptoDepositAddress_asset_network_key"
ON "CryptoDepositAddress"("asset", "network");

CREATE UNIQUE INDEX "CryptoDeposit_network_transactionHash_key"
ON "CryptoDeposit"("network", "transactionHash");

CREATE INDEX "CryptoDeposit_userId_createdAt_idx"
ON "CryptoDeposit"("userId", "createdAt");

ALTER TABLE "CryptoDeposit"
ADD CONSTRAINT "CryptoDeposit_userId_fkey"
FOREIGN KEY ("userId") REFERENCES "User"("id")
ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "CryptoDeposit"
ADD CONSTRAINT "CryptoDeposit_reviewedById_fkey"
FOREIGN KEY ("reviewedById") REFERENCES "User"("id")
ON DELETE SET NULL ON UPDATE CASCADE;
