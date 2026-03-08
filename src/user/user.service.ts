import { Injectable } from '@nestjs/common';
import { RegisterDto } from '../auth/dto/register.dto';

@Injectable()
export class UserService {

    createUser(registerDto: RegisterDto) {
        // db bussiness logic to get user by email
        return {
            message: "User created"
        }
    }
}
