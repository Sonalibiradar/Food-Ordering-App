import { Resolver, Mutation, Args, Int, Field, InputType, ObjectType } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { GqlAuthGuard } from '../auth/guards/gql-auth.guard';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@InputType()
class OrderItemInput {
    @Field(() => Int)
    menuItemId: number;

    @Field(() => Int)
    quantity: number;
}

@ObjectType()
class Order {
    @Field(() => Int)
    id: number;

    @Field()
    status: string;
}

@Resolver()
@UseGuards(GqlAuthGuard)
export class OrdersResolver {
    constructor(private ordersService: OrdersService) { }

    @Mutation(() => Order)
    async createOrder(
        @Args({ name: 'items', type: () => [OrderItemInput] }) items: OrderItemInput[],
        @CurrentUser() user: any,
    ) {
        return this.ordersService.create(user.userId, items);
    }
}
