import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCourDto } from './dto/create-cour.dto.js';
import { UpdateCourDto } from './dto/update-cour.dto.js';
import { Cours } from './entities/cour.entity.js';

@Injectable()
export class CoursService {
  constructor(
    @InjectRepository(Cours)
    private coursRepository: Repository<Cours>,
  ) {}

  async create(createCourDto: CreateCourDto): Promise<Cours> {
    const cours = this.coursRepository.create(createCourDto);
    return this.coursRepository.save(cours);
  }

  async findAll(): Promise<Cours[]> {
    return this.coursRepository
      .createQueryBuilder('cours')
      .leftJoinAndSelect('cours.coursEtudiants', 'inscription')
      .leftJoinAndSelect('inscription.etudiant', 'etudiant')
      .orderBy('cours.id', 'ASC')
      .getMany();
  }

  async findOne(id: number): Promise<Cours> {
    const cours = await this.coursRepository
      .createQueryBuilder('cours')
      .where('cours.id = :id', { id })
      .leftJoinAndSelect('cours.coursEtudiants', 'inscription')
      .leftJoinAndSelect('inscription.etudiant', 'etudiant')
      .getOne();

    if (!cours) {
      throw new NotFoundException(`Cours avec l'ID ${id} n'existe pas`);
    }
    return cours;
  }

  async update(id: number, updateCourDto: UpdateCourDto): Promise<Cours> {
    await this.findOne(id); // Vérifier que le cours existe
    await this.coursRepository.update(id, updateCourDto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const result = await this.coursRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Cours avec l'ID ${id} n'existe pas`);
    }
  }
}
