import { Resolver, Mutation, Args } from '@nestjs/graphql';
import { AuthService } from './auth.service';
import { LoginResponse } from './dto/auth.dto';

@Resolver()
export class AuthResolver {
    constructor(private authService: AuthService) { }

    @Mutation(() => LoginResponse)
    async login(
        @Args('email') email: string,
        @Args('password') pass: string,
    ) {
        return this.authService.login(email, pass);
    }
}
