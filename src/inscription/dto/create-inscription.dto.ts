import { IsNotEmpty, IsNumber, IsOptional, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateInscriptionDto {
  @ApiProperty({
    description: 'ID de l\'étudiant',
    example: 1,
    type: 'integer',
  })
  @IsNotEmpty()
  @IsNumber()
  etudiant_id: number;

  @ApiProperty({
    description: 'ID du cours',
    example: 1,
    type: 'integer',
  })
  @IsNotEmpty()
  @IsNumber()
  cours_id: number;

  @ApiProperty({
    description: 'Date d\'inscription au format YYYY-MM-DD',
    example: '2024-01-15',
  })
  @IsNotEmpty()
  @IsDateString()
  date: string;
}
