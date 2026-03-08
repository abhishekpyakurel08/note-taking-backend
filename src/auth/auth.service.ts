import { Injectable } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { UserService } from '../user/user.service';
import bcrypt from "bcrypt"

@Injectable()
export class AuthService {
    constructor(private readonly userService: UserService) { }

    async register(registerDto: RegisterDto) {

        const saltRounds = 10;
        const hash = await bcrypt.hash(registerDto.password, saltRounds)
        /** 
         1) check if user with email already exists
            2) hash password
            3) save user in database
            4) Generate JWT token i
            5) return the token
        */
        return this.userService.createUser({ ...registerDto, password: hash })




    }
}
