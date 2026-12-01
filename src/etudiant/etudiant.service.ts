import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateEtudiantDto } from './dto/create-etudiant.dto.js';
import { UpdateEtudiantDto } from './dto/update-etudiant.dto.js';
import { Etudiant } from './entities/etudiant.entity.js';

@Injectable()
export class EtudiantService {
  constructor(
    @InjectRepository(Etudiant)
    private etudiantRepository: Repository<Etudiant>,
  ) {}

  async create(createEtudiantDto: CreateEtudiantDto): Promise<Etudiant> {
    const etudiant = this.etudiantRepository.create(createEtudiantDto);
    return this.etudiantRepository.save(etudiant);
  }

  async findAll(): Promise<Etudiant[]> {
    return this.etudiantRepository
      .createQueryBuilder('etudiant')
      .leftJoinAndSelect('etudiant.coursEtudiants', 'inscription')
      .leftJoinAndSelect('inscription.cours', 'cours')
      .orderBy('etudiant.id', 'ASC')
      .getMany();
  }

  async findOne(id: number): Promise<Etudiant> {
    const etudiant = await this.etudiantRepository
      .createQueryBuilder('etudiant')
      .where('etudiant.id = :id', { id })
      .leftJoinAndSelect('etudiant.coursEtudiants', 'inscription')
      .leftJoinAndSelect('inscription.cours', 'cours')
      .getOne();

    if (!etudiant) {
      throw new NotFoundException(`Etudiant avec l'ID ${id} n'existe pas`);
    }
    return etudiant;
  }

  async update(
    id: number,
    updateEtudiantDto: UpdateEtudiantDto,
  ): Promise<Etudiant> {
    await this.findOne(id); // Vérifier que l'étudiant existe
    await this.etudiantRepository.update(id, updateEtudiantDto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const result = await this.etudiantRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Etudiant avec l'ID ${id} n'existe pas`);
    }
  }
}
