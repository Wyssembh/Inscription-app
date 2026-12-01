import { IsString, IsNotEmpty, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCourDto {
  @ApiProperty({
    description: 'Titre du cours',
    example: 'TypeScript Avancé',
    minLength: 2,
  })
  @IsNotEmpty()
  @IsString()
  @MinLength(2)
  titre: string;
}
