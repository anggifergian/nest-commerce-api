/*
  Warnings:

  - Added the required column `channel` to the `order_payments` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "PaymentChannel" AS ENUM ('VIRTUAL_ACCOUNT', 'QRIS', 'CARD');

-- AlterTable
ALTER TABLE "order_payments" ADD COLUMN     "canceledAt" TIMESTAMP(3),
ADD COLUMN     "channel" "PaymentChannel" NOT NULL,
ADD COLUMN     "failedAt" TIMESTAMP(3),
ADD COLUMN     "paidAt" TIMESTAMP(3),
ALTER COLUMN "method" DROP NOT NULL;
