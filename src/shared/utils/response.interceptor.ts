import {
    CallHandler,
    ExecutionContext,
    Injectable,
    NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';

export interface IApiResponse<T> {
    data: T;
    meta?: unknown;
    message?: string;
}

@Injectable()
export class ResponseInterceptor<T>
    implements NestInterceptor<T, IApiResponse<T>>
{
    intercept(
        _: ExecutionContext,
        next: CallHandler<T>,
    ): Observable<IApiResponse<T>> {
        return next.handle().pipe(
            map((result: T | { data: T; meta: unknown }) => {
                if (
                    result &&
                    typeof result === 'object' &&
                    'data' in result &&
                    'meta' in result
                ) {
                    return {
                        message: 'success',
                        data: result.data,
                        meta: result.meta,
                    };
                }

                return { message: 'success', data: result };
            }),
        );
    }
}
