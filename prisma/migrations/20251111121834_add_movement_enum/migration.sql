/*
  Warnings:

  - The `referenceType` column on the `stock_movements` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - Changed the type of `type` on the `stock_movements` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "MovementType" AS ENUM ('IN', 'OUT', 'TRANSFER', 'ADJUSTMENT', 'RESERVE', 'RELEASE', 'RETURN');

-- CreateEnum
CREATE TYPE "MovementReferenceType" AS ENUM ('PURCHASE', 'ORDER', 'RETURN', 'MANUAL_ADJUSTMENT');

-- AlterTable
ALTER TABLE "stock_movements" DROP COLUMN "type",
ADD COLUMN     "type" "MovementType" NOT NULL,
DROP COLUMN "referenceType",
ADD COLUMN     "referenceType" "MovementReferenceType";
