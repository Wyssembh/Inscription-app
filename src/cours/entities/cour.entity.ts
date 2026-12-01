import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import type { Relation } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import type { Inscription } from '../../inscription/entities/inscription.entity.js';

@Entity('cours')
export class Cours {
  @ApiProperty({
    description: 'ID unique du cours',
    example: 1,
    type: 'integer',
  })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({
    description: 'Titre du cours',
    example: 'TypeScript Avancé',
  })
  @Column()
  titre: string;

  @ApiProperty({
    description: 'Liste des inscriptions au cours',
    isArray: true,
    type: 'array',
  })
  @OneToMany('Inscription', 'cours')
  coursEtudiants: Relation<Inscription[]>;
}