-- CreateEnum
CREATE TYPE "WarehouseEventType" AS ENUM ('IN', 'OUT', 'TRANSFER', 'ADJUSTMENT', 'RESERVE', 'RELEASE', 'RETURN');

-- CreateTable
CREATE TABLE "warehouse_events" (
    "id" UUID NOT NULL,
    "warehouseId" UUID NOT NULL,
    "type" "WarehouseEventType" NOT NULL,
    "referenceId" TEXT,
    "metadata" JSONB,
    "happenedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "warehouse_events_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "warehouse_events" ADD CONSTRAINT "warehouse_events_warehouseId_fkey" FOREIGN KEY ("warehouseId") REFERENCES "warehouses"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
