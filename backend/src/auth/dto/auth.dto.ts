import { ObjectType, Field, Int } from '@nestjs/graphql';

@ObjectType()
export class AuthUser {
    @Field(() => Int)
    id: number;

    @Field()
    email: string;

    @Field()
    name: string;

    @Field()
    role: string;

    @Field()
    country: string;
}

@ObjectType()
export class LoginResponse {
    @Field()
    access_token: string;

    @Field(() => AuthUser)
    user: AuthUser;
}
