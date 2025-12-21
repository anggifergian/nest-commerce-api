/*
  Warnings:

  - The values [CAPTURED] on the enum `OrderPaymentStatus` will be removed. If these variants are still used in the database, this will fail.
  - Made the column `amount` on table `order_payments` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "OrderPaymentStatus_new" AS ENUM ('PENDING', 'AWAITING_CONFIRMATION', 'AUTHORIZED', 'PAID', 'FAILED', 'EXPIRED', 'CANCELLED', 'REFUNDED', 'PARTIALLY_REFUNDED');
ALTER TABLE "order_payments" ALTER COLUMN "status" TYPE "OrderPaymentStatus_new" USING ("status"::text::"OrderPaymentStatus_new");
ALTER TYPE "OrderPaymentStatus" RENAME TO "OrderPaymentStatus_old";
ALTER TYPE "OrderPaymentStatus_new" RENAME TO "OrderPaymentStatus";
DROP TYPE "public"."OrderPaymentStatus_old";
COMMIT;

-- AlterTable
ALTER TABLE "order_payments" ALTER COLUMN "amount" SET NOT NULL;
