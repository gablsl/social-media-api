import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ConfigService } from '@nestjs/config';
import { User } from '../types/user.type';

@Injectable()
export class LoginResponseInterceptor implements NestInterceptor {
  constructor(private readonly configService: ConfigService) {}

  intercept(_context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      map((data: User) => {
        const rawExpires =
          this.configService.get<string>('NESTJS_JWT_EXPIRES_IN') ||
          process.env.NESTJS_JWT_EXPIRES_IN ||
          '3600';
        const expiresIn = this.parseExpiresToSeconds(rawExpires);

        const tokenType = 'Bearer';

        return {
          message: 'Logged in successful',
          tokenType,
          expiresIn,
          ...data,
        };
      }),
    );
  }

  private parseExpiresToSeconds(value: string | number): number {
    if (typeof value === 'number') return value;
    const v = String(value).trim();
    if (/^\d+$/.test(v)) return parseInt(v, 10);
    const unit = v.slice(-1);
    const num = parseInt(v.slice(0, -1), 10);
    if (Number.isNaN(num)) return 3600;
    switch (unit) {
      case 's':
        return num;
      case 'm':
        return num * 60;
      case 'h':
        return num * 3600;
      case 'd':
        return num * 86400;
      default:
        return parseInt(v, 10) || 3600;
    }
  }
}
