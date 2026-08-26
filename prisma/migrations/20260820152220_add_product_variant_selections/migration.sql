-- CreateTable
CREATE TABLE "product_variant_selections" (
    "id" UUID NOT NULL,
    "variantId" UUID NOT NULL,
    "optionId" UUID NOT NULL,
    "optionValueId" UUID NOT NULL,

    CONSTRAINT "product_variant_selections_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "product_variant_selections_variantId_optionId_key" ON "product_variant_selections"("variantId", "optionId");

-- AddForeignKey
ALTER TABLE "product_variant_selections" ADD CONSTRAINT "product_variant_selections_variantId_fkey" FOREIGN KEY ("variantId") REFERENCES "product_variants"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "product_variant_selections" ADD CONSTRAINT "product_variant_selections_optionId_fkey" FOREIGN KEY ("optionId") REFERENCES "product_options"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "product_variant_selections" ADD CONSTRAINT "product_variant_selections_optionValueId_fkey" FOREIGN KEY ("optionValueId") REFERENCES "product_option_values"("id") ON DELETE CASCADE ON UPDATE CASCADE;
