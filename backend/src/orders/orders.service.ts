import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class OrdersService {
    constructor(private prisma: PrismaService) { }

    async create(userId: number, items: { menuItemId: number; quantity: number }[]) {
        // Calculate total logic omitted for brevity, assuming generic price
        return this.prisma.order.create({
            data: {
                userId,
                status: 'PENDING',
                total: 100.0, // Mock total
                items: {
                    create: items.map(i => ({
                        name: "Item " + i.menuItemId, // Simplify
                        price: 10.0,
                        quantity: i.quantity
                    }))
                }
            },
        });
    }
}
