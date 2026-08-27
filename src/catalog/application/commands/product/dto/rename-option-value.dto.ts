import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class RenameOptionValueDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    value!: string;
}
