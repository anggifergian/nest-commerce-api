import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class RenameProductOptionDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    name!: string;
}
