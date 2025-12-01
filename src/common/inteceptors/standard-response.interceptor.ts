import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Request } from 'express';

interface StandardResponseProps<T> {
  data: T;
  meta?: { [key: string]: any };
  links?: { [key: string]: string | null };
}

@Injectable()
export class StandardResponseInterceptor<T>
  implements NestInterceptor<T, StandardResponseProps<T>>
{
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<StandardResponseProps<T>> {
    return next.handle().pipe(
      map((data: T) => {
        const request: Request = context.switchToHttp().getRequest();

        const page = parseInt(request.query.page as string, 10) || 1;
        const limit = parseInt(request.query.limit as string, 10) || 10;

        const response: StandardResponseProps<T> = {
          data: data,
        };

        if (Array.isArray(data)) {
          const total = data.length;
          const totalPages = Math.ceil(total / limit);

          response.meta = {
            total,
            page,
            limit,
            totalPages,
          };

          response.links = {
            self: `${request.protocol}://${request.get('host')}${request.originalUrl}?limit=${limit}}`,
            next:
              page < totalPages
                ? `${request.protocol}://${request.get('host')}${request.baseUrl}${request.path}?page=${page + 1}&limit=${limit}`
                : null,
            prev:
              page > 1
                ? `${request.protocol}://${request.get('host')}${request.baseUrl}${request.path}?page=${page - 1}&limit=${limit}`
                : null,
          };
        }

        return response;
      }),
    );
  }
}
