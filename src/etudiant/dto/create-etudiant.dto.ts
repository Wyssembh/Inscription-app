import { IsString, IsNotEmpty, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateEtudiantDto {
  @ApiProperty({
    description: 'Nom complet de l\'étudiant',
    example: 'Jean Dupont',
    minLength: 2,
  })
  @IsNotEmpty()
  @IsString()
  @MinLength(3)
  name: string;
}
