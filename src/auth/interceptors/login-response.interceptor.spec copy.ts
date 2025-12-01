import { ConfigService } from '@nestjs/config';
import { LoginResponseInterceptor } from './login-response.interceptor';

describe('LoginResponseInterceptor', () => {
  // 1. Create a mock ConfigService object
  const mockConfigService: Partial<ConfigService> = {
    // Mimic the 'get' method used in the interceptor
    get: jest.fn((key: string) => {
      if (key === 'NESTJS_JWT_EXPIRES_IN') {
        // Provide a test value for the expiration time
        return '1h';
      }
      return undefined;
    }),
  };

  it('should be defined', () => {
    // 2. Pass the mock object into the constructor
    const interceptor = new LoginResponseInterceptor(
      mockConfigService as ConfigService,
    );

    // The error is gone, and the interceptor is successfully instantiated
    expect(interceptor).toBeDefined();
  });

  // 3. You can add more detailed tests here:
  it('should correctly calculate expiresIn seconds', () => {
    const interceptor = new LoginResponseInterceptor(
      mockConfigService as ConfigService,
    );

    // The map function should return the expires in seconds
    const expiresIn = interceptor['parseExpiresToSeconds']('2h');

    // 2 hours * 3600 seconds/hour = 7200
    expect(expiresIn).toBe(7200);
  });
});
