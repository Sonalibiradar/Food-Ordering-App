import 'dotenv/config';
import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
    const password = await bcrypt.hash('password', 10);

    // Users
    const admin = await prisma.user.upsert({
        where: { email: 'admin@example.com' },
        update: {},
        create: {
            email: 'admin@example.com',
            password,
            name: 'Admin User',
            role: 'ADMIN',
            country: 'INDIA',
        },
    });

    const manager = await prisma.user.upsert({
        where: { email: 'manager@example.com' },
        update: {},
        create: {
            email: 'manager@example.com',
            password,
            name: 'Manager User',
            role: 'MANAGER',
            country: 'INDIA',
        },
    });

    const memberIndia = await prisma.user.upsert({
        where: { email: 'user@india.com' },
        update: {},
        create: {
            email: 'user@india.com',
            password,
            name: 'Indian User',
            role: 'MEMBER',
            country: 'INDIA',
        },
    });

    const memberUS = await prisma.user.upsert({
        where: { email: 'user@usa.com' },
        update: {},
        create: {
            email: 'user@usa.com',
            password,
            name: 'American User',
            role: 'MEMBER',
            country: 'AMERICA',
        },
    });

    // Restaurants
    // Clear existing to avoid duplicates if run multiple times without reset
    await prisma.menuItem.deleteMany({});
    await prisma.restaurant.deleteMany({});

    await prisma.restaurant.create({
        data: {
            name: 'Spicy Curry House',
            country: 'INDIA',
            image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
            menuItems: {
                create: [
                    { name: 'Butter Chicken', price: 12.99, image: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db" },
                    { name: 'Naan', price: 2.50, image: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e0" },
                ],
            },
        },
    });

    await prisma.restaurant.create({
        data: {
            name: 'Burger Joint',
            country: 'AMERICA',
            image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add",
            menuItems: {
                create: [
                    { name: 'Cheeseburger', price: 10.99, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd" },
                    { name: 'Fries', price: 3.99, image: "https://images.unsplash.com/photo-1576107232684-1279f390859f" },
                ],
            },
        },
    });

    console.log('Seeding finished.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
