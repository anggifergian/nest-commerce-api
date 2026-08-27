import 'class-validator';
import { IsEmail, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class AuthLoginDto {
    @IsNotEmpty()
    @IsEmail()
    email!: string;

    @IsNotEmpty()
    @IsString()
    @MaxLength(255)
    password!: string;
}
