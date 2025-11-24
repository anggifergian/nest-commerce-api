/*
  Warnings:

  - You are about to drop the column `referenceId` on the `warehouse_events` table. All the data in the column will be lost.
  - Added the required column `orderId` to the `warehouse_events` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "warehouse_events" DROP COLUMN "referenceId",
ADD COLUMN     "orderId" TEXT NOT NULL;
