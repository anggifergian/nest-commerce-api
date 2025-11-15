import { Type } from 'class-transformer';
import { IsOptional, IsEmail, IsString, MaxLength } from 'class-validator';

export class QueryUserDto {
    @IsOptional()
    @IsEmail({}, { message: 'Invalid email format' })
    email?: string;

    @IsOptional()
    @IsString()
    @MaxLength(255)
    search?: string;

    @IsOptional()
    @Type(() => Number)
    limit?: number = 20;

    @IsOptional()
    @Type(() => Number)
    offset?: number = 0;
}
