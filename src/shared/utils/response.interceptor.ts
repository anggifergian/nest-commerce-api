import {
    CallHandler,
    ExecutionContext,
    Injectable,
    NestInterceptor,
} from '@nestjs/common';
import { map, Observable } from 'rxjs';

export interface IApiResponse<T> {
    data: T;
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
        return next
            .handle()
            .pipe(map((data: T) => ({ data, message: 'success' })));
    }
}
