/*
  Warnings:

  - A unique constraint covering the columns `[providerRef]` on the table `order_payments` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[orderId,attemptNo]` on the table `order_payments` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `attemptNo` to the `order_payments` table without a default value. This is not possible if the table is not empty.
  - Made the column `externalId` on table `order_payments` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "order_payments" ADD COLUMN     "attemptNo" INTEGER NOT NULL,
ADD COLUMN     "providerRef" TEXT,
ALTER COLUMN "externalId" SET NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "order_payments_providerRef_key" ON "order_payments"("providerRef");

-- CreateIndex
CREATE UNIQUE INDEX "order_payments_orderId_attemptNo_key" ON "order_payments"("orderId", "attemptNo");
