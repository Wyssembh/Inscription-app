import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, Unique } from 'typeorm';
import type { Relation } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Etudiant } from '../../etudiant/entities/etudiant.entity.js';
import { Cours } from '../../cours/entities/cour.entity.js';

@Entity('inscriptions')
@Unique(['etudiant_id', 'cours_id'])
export class Inscription {
  @ApiProperty({
    description: 'ID unique de l\'inscription',
    example: 1,
    type: 'integer',
  })
  @PrimaryGeneratedColumn()
  id: number;

  @ApiProperty({
    description: 'Date d\'inscription au format YYYY-MM-DD',
    example: '2024-01-15',
  })
  @Column({ type: 'date' })
  date: string;

  @ApiProperty({
    description: 'ID de l\'étudiant inscrit',
    example: 1,
    type: 'integer',
  })
  @Column({ nullable: false })
  etudiant_id: number;

  @ApiProperty({
    description: 'ID du cours auquel l\'étudiant est inscrit',
    example: 1,
    type: 'integer',
  })
  @Column({ nullable: false })
  cours_id: number;

  @ApiProperty({
    description: 'Données complètes de l\'étudiant',
    type: Etudiant,
  })
  @ManyToOne(() => Etudiant, (e) => e.coursEtudiants, { 
    onDelete: 'CASCADE', 
    nullable: false,
  })
  @JoinColumn({ name: 'etudiant_id' })
  etudiant: Relation<Etudiant>;

  @ApiProperty({
    description: 'Données complètes du cours',
    type: Cours,
  })
  @ManyToOne(() => Cours, (c) => c.coursEtudiants, { 
    onDelete: 'CASCADE', 
    nullable: false,
  })
  @JoinColumn({ name: 'cours_id' })
  cours: Relation<Cours>;
}