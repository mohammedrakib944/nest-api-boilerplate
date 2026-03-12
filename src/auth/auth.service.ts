import { Injectable } from '@nestjs/common';
import { RegisterUserDto } from 'src/user/dto/user-register.dto';
import { UserService } from 'src/user/user.service';

@Injectable()
export class AuthService {
  constructor(private readonly userService: UserService) {}
  registerUser(registerUserDto: RegisterUserDto) {
    return this.userService.createUser(registerUserDto);
  }
}
