import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { RegisterUserDto } from './dto/user-register.dto';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  async createUser(registerUserData: RegisterUserDto) {
    const user = await this.prisma.user.create({ data: registerUserData });
    return { msg: 'User created!', data: user };
  }
}
