import { Resolver, Query, Mutation, Args } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { RestaurantsService } from './restaurants.service';
import { Restaurant, CreateRestaurantInput } from './dto/restaurant.dto';
import { GqlAuthGuard } from '../auth/guards/gql-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CurrentUser } from '../auth/decorators/current-user.decorator';

@Resolver(() => Restaurant)
@UseGuards(GqlAuthGuard, RolesGuard)
export class RestaurantsResolver {
    constructor(private restaurantsService: RestaurantsService) { }

    @Query(() => [Restaurant])
    async restaurants(@CurrentUser() user: any) {
        return this.restaurantsService.findAll(user.country);
    }

    @Mutation(() => Restaurant)
    @Roles('ADMIN', 'MANAGER')
    async createRestaurant(
        @Args('input') input: CreateRestaurantInput,
        @CurrentUser() user: any,
    ) {
        return this.restaurantsService.create(input, user.country);
    }
}
