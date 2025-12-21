/*
  Warnings:

  - The `status` column on the `order_shipments` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - Changed the type of `status` on the `order_payments` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "OrderShipmentStatus" AS ENUM ('PENDING', 'FULFILLING', 'READY_TO_SHIP', 'PICKED_UP', 'IN_TRANSIT', 'OUT_OF_DELIVERY', 'DELIVERED', 'FAILED', 'CANCELLED');

-- CreateEnum
CREATE TYPE "OrderPaymentStatus" AS ENUM ('PENDING', 'AWAITING_CONFIRMATION', 'AUTHORIZED', 'CAPTURED', 'FAILED', 'EXPIRED', 'CANCELLED', 'REFUNDED', 'PARTIALLY_REFUNDED');

-- AlterTable
ALTER TABLE "order_payments" DROP COLUMN "status",
ADD COLUMN     "status" "OrderPaymentStatus" NOT NULL;

-- AlterTable
ALTER TABLE "order_shipments" DROP COLUMN "status",
ADD COLUMN     "status" "OrderShipmentStatus" NOT NULL DEFAULT 'PENDING';
