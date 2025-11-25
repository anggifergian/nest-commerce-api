import 'dotenv/config';
import { env } from 'prisma/config';
import { PrismaClient } from '../../generated/prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient({ datasourceUrl: env('DATABASE_URL') });

export default async function DevelopmentSeed() {
    console.log('Starting seeding');

    await prisma.stockMovement.deleteMany();
    await prisma.stock.deleteMany();
    await prisma.address.deleteMany();
    await prisma.productVariant.deleteMany();
    await prisma.product.deleteMany();
    await prisma.warehouse.deleteMany();
    await prisma.user.deleteMany();

    // [0] USER ADMIN
    const user = await prisma.user.create({
        data: {
            email: 'ab_testing@gmail.com',
            password: await bcrypt.hash('testing_123', 10),
        },
    });

    // [1] WAREHOUSE
    const warehouses = await Promise.all([
        prisma.warehouse.create({
            data: {
                code: 'WH20251124A01',
                name: 'WH Semarang',
            },
        }),
        prisma.warehouse.create({
            data: {
                code: 'WH20251124A02',
                name: 'WH Solo',
            },
        }),
        prisma.warehouse.create({
            data: {
                code: 'WH20251124A03',
                name: 'WH Wonosobo',
            },
        }),
    ]);

    // [2] WAREHOUSE ADDRESS
    await prisma.address.createMany({
        data: [
            {
                province: 'Jawa Tengah',
                city: 'Semarang',
                district: 'Kalibanteng Kulon',
                postalCode: '50145',
                line: 'Jl. Senopati No. 123',
                warehouseId: warehouses[0].id,
            },
            {
                province: 'Jawa Tengah',
                city: 'Surakarta',
                district: 'Laweyan',
                postalCode: '57141',
                line: 'Jl. Sudirman No. 456',
                warehouseId: warehouses[1].id,
            },
            {
                province: 'Jawa Tengah',
                city: 'Wonosobo',
                district: 'Tawangsari',
                postalCode: '56313',
                line: 'Jl. Dago No. 789',
                warehouseId: warehouses[2].id,
            },
        ],
    });

    // [3] Product & Variant
    const product1 = await prisma.product.create({
        include: { variants: true },
        data: {
            name: 'Iphone 17',
            description: 'Magichromatic',
            category: 'Smartphone',
            variants: {
                create: [
                    {
                        sku: 'SMPIP17256LV',
                        name: 'Iphone 17 256GB',
                        price: 15499000,
                        uom: 'unit',
                        weight: 2500,
                        attributes: {
                            storage: '256GB',
                            color: 'Lavender',
                        },
                    },
                    {
                        sku: 'SMPIP17256SG',
                        name: 'Iphone 17 256GB',
                        price: 15499000,
                        uom: 'unit',
                        weight: 2500,
                        attributes: {
                            storage: '256GB',
                            color: 'Sage',
                        },
                    },
                    {
                        sku: 'SMPIP17256MB',
                        name: 'Iphone 17 256GB',
                        price: 15499000,
                        uom: 'unit',
                        weight: 2500,
                        attributes: {
                            storage: '256GB',
                            color: 'Mist Blue',
                        },
                    },
                    {
                        sku: 'SMPIP17512LV',
                        name: 'Iphone 17 512GB',
                        price: 17499000,
                        uom: 'unit',
                        weight: 2500,
                        attributes: {
                            storage: '512GB',
                            color: 'Lavender',
                        },
                    },
                    {
                        sku: 'SMPIP17512SG',
                        name: 'Iphone 17 512GB',
                        price: 17499000,
                        uom: 'unit',
                        weight: 2500,
                        attributes: {
                            storage: '512GB',
                            color: 'Sage',
                        },
                    },
                    {
                        sku: 'SMPIP17512MB',
                        name: 'Iphone 17 512GB',
                        price: 17499000,
                        uom: 'unit',
                        weight: 2500,
                        attributes: {
                            storage: '512GB',
                            color: 'Mist Blue',
                        },
                    },
                ],
            },
        },
    });

    const product2 = await prisma.product.create({
        include: { variants: true },
        data: {
            name: 'Iphone Air',
            description: 'The thinnest iPhone ever.',
            category: 'Smartphone',
            variants: {
                create: [
                    {
                        sku: 'SMPIPAIR256SB',
                        name: 'Iphone Air 256GB',
                        price: 20249000,
                        uom: 'unit',
                        weight: 2250,
                        attributes: {
                            storage: '256GB',
                            color: 'Sky Blue',
                        },
                    },
                    {
                        sku: 'SMPIPAIR256SA',
                        name: 'Iphone Air 256GB',
                        price: 20249000,
                        uom: 'unit',
                        weight: 2250,
                        attributes: {
                            storage: '256GB',
                            color: 'Space Black',
                        },
                    },
                    {
                        sku: 'SMPIPAIR256CW',
                        name: 'Iphone Air 256GB',
                        price: 20249000,
                        uom: 'unit',
                        weight: 2250,
                        attributes: {
                            storage: '256GB',
                            color: 'Cloud White',
                        },
                    },
                    {
                        sku: 'SMPIPAIR512SB',
                        name: 'Iphone Air 512GB',
                        price: 24499000,
                        uom: 'unit',
                        weight: 2250,
                        attributes: {
                            storage: '512GB',
                            color: 'Sky Blue',
                        },
                    },
                    {
                        sku: 'SMPIPAIR512SA',
                        name: 'Iphone Air 512GB',
                        price: 24499000,
                        uom: 'unit',
                        weight: 2250,
                        attributes: {
                            storage: '512GB',
                            color: 'Space Black',
                        },
                    },
                    {
                        sku: 'SMPIPAIR512CW',
                        name: 'Iphone Air 512GB',
                        price: 24499000,
                        uom: 'unit',
                        weight: 2250,
                        attributes: {
                            storage: '512GB',
                            color: 'Cloud White',
                        },
                    },
                ],
            },
        },
    });

    console.log(`Created products and variants`);

    // [4] Stock & Stock Movement
    const allVariants = [...product1.variants, ...product2.variants];

    const stocks: any[] = [];
    const movements: any[] = [];

    for (const warehouse of warehouses) {
        for (const variant of allVariants) {
            const initialQuantity = Math.floor(Math.random() * 50) + 10;

            const stock = await prisma.stock.create({
                data: {
                    warehouseId: warehouse.id,
                    productVariantId: variant.id,
                    availableQuantity: initialQuantity,
                    reservedQuantity: 0,
                },
            });

            stocks.push(stock);

            const movement = await prisma.stockMovement.create({
                data: {
                    warehouseId: warehouse.id,
                    productVariantId: variant.id,
                    type: 'IN',
                    quantity: initialQuantity,
                    referenceType: 'PURCHASE',
                    referenceId: `PO-${Math.floor(Math.random() * 100_000)}`,
                    notes: 'Initial stock from purchase order.',
                    performedBy: user.id,
                },
            });

            movements.push(movement);
        }
    }

    console.log(`Stocks created:`, stocks.length);
    console.log(`Stock movements created:`, movements.length);
    console.log(`Seeding completed successfully.`);
}
