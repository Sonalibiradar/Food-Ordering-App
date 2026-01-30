import { ObjectType, Field, Int, Float, InputType } from '@nestjs/graphql';

@ObjectType()
export class MenuItem {
    @Field(() => Int)
    id: number;

    @Field()
    name: string;

    @Field(() => Float)
    price: number;

    @Field({ nullable: true })
    image?: string;
}

@ObjectType()
export class Restaurant {
    @Field(() => Int)
    id: number;

    @Field()
    name: string;

    @Field()
    country: string;

    @Field({ nullable: true })
    image?: string;

    @Field(() => [MenuItem])
    menuItems: MenuItem[];
}

@InputType()
export class CreateMenuItemInput {
    @Field()
    name: string;

    @Field(() => Float)
    price: number;
}

@InputType()
export class CreateRestaurantInput {
    @Field()
    name: string;

    @Field({ nullable: true })
    image?: string;

    @Field(() => [CreateMenuItemInput])
    menuItems: CreateMenuItemInput[];
}
