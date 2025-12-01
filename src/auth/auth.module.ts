import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthService } from './auth.service';
import { PassportModule } from '@nestjs/passport';
import { AuthController } from './auth.controller';
import { LocalStrategy } from './local.strategy';
import { UsersModule } from 'src/users/users.module';
import { LoginResponseInterceptor } from './interceptors/login-response.interceptor';
import { RegisterResponseInterceptor } from './interceptors/register-response.interceptor';

@Module({
  controllers: [AuthController],
  providers: [
    AuthService,
    LocalStrategy,
    LoginResponseInterceptor,
    RegisterResponseInterceptor,
  ],
  imports: [
    UsersModule,
    PassportModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get('NESTJS_SECRET_TOKEN'),
        signOptions: {
          expiresIn: configService.get('NESTJS_JWT_EXPIRATION_TIME'),
        },
      }),
      inject: [ConfigService],
    }),
  ],
})
export class AuthModule {}
