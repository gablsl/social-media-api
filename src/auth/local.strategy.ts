import { Strategy } from 'passport-local';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly authService: AuthService) {
    super({
      usernameField: 'username',
      passwordField: 'password',
    });
  }

  async validate(username: string, password: string): Promise<any> {
    const result: unknown = await this.authService.validateUser(
      username,
      password,
    );

    if (!result || typeof result !== 'object') {
      throw new UnauthorizedException("You don't have access to this resource");
    }

    const user = result as { id: string; username: string; [key: string]: any };

    return user;
  }
}
