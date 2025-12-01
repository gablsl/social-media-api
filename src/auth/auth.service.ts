import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { UsersService } from 'src/users/users.service';
import { RegisterDto } from './dto/register.dto';
import { User } from './types/user.type';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {}

  async register(registerDto: RegisterDto) {
    const { password } = registerDto;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = this.usersService.create({
      ...registerDto,
      password: hashedPassword,
    });

    return user;
  }

  async login(user: User) {
    const { id, username } = user;
    const payload = { sub: id, username: username };
    const accessToken = await this.jwtService.signAsync(payload, {
      expiresIn: this.configService.get('NESTJS_JWT_EXPIRES_IN'),
    });

    return { accessToken, user };
  }

  async validateUser(username: string, pass: string): Promise<any> {
    const user = await this.usersService.findByUsername(username);

    if (!user) {
      return null;
    }

    const isMatch = await bcrypt.compare(pass, user.password);

    if (isMatch) {
      const { password, ...result } = user;
      return result as User;
    } else {
      throw new UnauthorizedException('The password is incorrect');
    }
  }
}
