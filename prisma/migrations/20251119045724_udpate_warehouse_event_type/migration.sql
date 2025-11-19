/*
  Warnings:

  - The values [IN,OUT,TRANSFER,ADJUSTMENT,RESERVE,RELEASE,RETURN] on the enum `WarehouseEventType` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "WarehouseEventType_new" AS ENUM ('ORDER_ASSIGNED', 'ORDER_SHIPPED', 'ORDER_FULFILLED', 'ORDER_DELAYED', 'ORDER_CANCELLED');
ALTER TABLE "warehouse_events" ALTER COLUMN "type" TYPE "WarehouseEventType_new" USING ("type"::text::"WarehouseEventType_new");
ALTER TYPE "WarehouseEventType" RENAME TO "WarehouseEventType_old";
ALTER TYPE "WarehouseEventType_new" RENAME TO "WarehouseEventType";
DROP TYPE "public"."WarehouseEventType_old";
COMMIT;
