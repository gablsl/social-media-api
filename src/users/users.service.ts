import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { CreateUserDto } from './dtos/create-user.dto';
import { UpdateUserDto } from './dtos/update-user.dto';

import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(createUserDto: CreateUserDto) {
    const user = await this.prismaService.user.findFirst({
      where: {
        OR: [
          { username: createUserDto.username },
          { email: createUserDto.email },
        ],
      },
    });

    if (user?.username === createUserDto.username) {
      throw new ConflictException('The username already exists');
    }
    if (user?.email === createUserDto.email) {
      throw new ConflictException('The email already exists');
    }

    return this.prismaService.user.create({
      data: createUserDto,
      select: {
        id: true,
        name: true,
        username: true,
        email: true,
        password: false,
        bio: true,
        avatarUrl: true,
        backgroundUrl: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  findAll() {
    return this.prismaService.user.findMany({
      select: {
        id: true,
        name: true,
        username: true,
        email: true,
        password: false,
        bio: true,
        avatarUrl: true,
        backgroundUrl: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  async findOne(id: string) {
    const user = await this.prismaService.user.findFirst({
      where: { id },
      select: {
        id: true,
        name: true,
        username: true,
        email: true,
        password: false,
        bio: true,
        avatarUrl: true,
        backgroundUrl: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async findByUsername(username: string) {
    const user = await this.prismaService.user.findFirst({
      where: {
        username,
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    const user = await this.prismaService.user.findFirst({
      where: { id },
      select: {
        password: false,
      },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return this.prismaService.user.update({
      where: { id },
      data: { ...updateUserDto },
      select: {
        id: true,
        name: true,
        username: true,
        email: true,
        password: false,
        bio: true,
        avatarUrl: true,
        backgroundUrl: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }

  async remove(id: string) {
    const user = await this.prismaService.user.findFirst({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return this.prismaService.user.delete({
      where: { id },
    });
  }
}
