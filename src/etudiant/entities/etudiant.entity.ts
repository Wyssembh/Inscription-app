import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import type { Relation } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import type { Inscription } from '../../inscription/entities/inscription.entity.js';

@Entity('etudiants')
export class Etudiant {
  @ApiProperty({
    description: 'ID unique de l\'étudiant',
    example: 1,
    type: 'integer',
  })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({
    description: 'Nom complet de l\'étudiant',
    example: 'Jean Dupont',
  })
  @Column({ unique: true })
  name: string;

  @ApiProperty({
    description: 'Liste des inscriptions de l\'étudiant',
    isArray: true,
    type: 'array',
  })
  @OneToMany('Inscription', 'etudiant')
  coursEtudiants: Relation<Inscription[]>;
}
