import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRestaurantInput } from './dto/restaurant.dto';

@Injectable()
export class RestaurantsService {
    constructor(private prisma: PrismaService) { }

    async findAll(country: string) {
        return this.prisma.restaurant.findMany({
            where: { country },
            include: { menuItems: true },
        });
    }

    async create(input: CreateRestaurantInput, country: string) {
        return this.prisma.restaurant.create({
            data: {
                name: input.name,
                country,
                image: input.image,
                menuItems: {
                    create: input.menuItems,
                },
            },
            include: { menuItems: true },
        });
    }
}
