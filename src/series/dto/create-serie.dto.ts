import { IsNotEmpty, IsString } from 'class-validator';


export class CreateSerieDto {
    @IsString()
    @IsNotEmpty()
    titulo: string;
}

