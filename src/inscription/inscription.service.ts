import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateInscriptionDto } from './dto/create-inscription.dto.js';
import { UpdateInscriptionDto } from './dto/update-inscription.dto.js';
import { Inscription } from './entities/inscription.entity.js';
import { EtudiantService } from '../etudiant/etudiant.service.js';
import { CoursService } from '../cours/cours.service.js';

@Injectable()
export class InscriptionService {
  constructor(
    @InjectRepository(Inscription)
    private inscriptionRepository: Repository<Inscription>,
    private etudiantService: EtudiantService,
    private coursService: CoursService,
  ) {}

  async create(createInscriptionDto: CreateInscriptionDto): Promise<Inscription> {
    // Vérifier que l'étudiant existe
    await this.etudiantService.findOne(createInscriptionDto.etudiant_id);

    // Vérifier que le cours existe
    await this.coursService.findOne(createInscriptionDto.cours_id);

    // Vérifier qu'il n'y a pas d'inscription dupliquée
    const existingInscription = await this.inscriptionRepository
      .createQueryBuilder('inscription')
      .where('inscription.etudiant_id = :etudiant_id', {
        etudiant_id: createInscriptionDto.etudiant_id,
      })
      .andWhere('inscription.cours_id = :cours_id', {
        cours_id: createInscriptionDto.cours_id,
      })
      .getOne();

    if (existingInscription) {
      throw new ConflictException(
        'L\'étudiant est déjà inscrit à ce cours',
      );
    }

    const inscription = this.inscriptionRepository.create(createInscriptionDto);
    return this.inscriptionRepository.save(inscription);
  }

  async findAll(): Promise<Inscription[]> {
    return this.inscriptionRepository
      .createQueryBuilder('inscription')
      .leftJoinAndSelect('inscription.etudiant', 'etudiant')
      .leftJoinAndSelect('inscription.cours', 'cours')
      .orderBy('inscription.id', 'ASC')
      .getMany();
  }

  async findOne(id: number): Promise<Inscription> {
    const inscription = await this.inscriptionRepository
      .createQueryBuilder('inscription')
      .where('inscription.id = :id', { id })
      .leftJoinAndSelect('inscription.etudiant', 'etudiant')
      .leftJoinAndSelect('inscription.cours', 'cours')
      .getOne();

    if (!inscription) {
      throw new NotFoundException(`Inscription avec l'ID ${id} n'existe pas`);
    }
    return inscription;
  }

  async update(
    id: number,
    updateInscriptionDto: UpdateInscriptionDto,
  ): Promise<Inscription> {
    await this.findOne(id); // Vérifier que l'inscription existe

    if (updateInscriptionDto.etudiant_id) {
      await this.etudiantService.findOne(updateInscriptionDto.etudiant_id);
    }

    if (updateInscriptionDto.cours_id) {
      await this.coursService.findOne(updateInscriptionDto.cours_id);
    }

    await this.inscriptionRepository.update(id, updateInscriptionDto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const result = await this.inscriptionRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Inscription avec l'ID ${id} n'existe pas`);
    }
  }

  // Méthodes spéciales avec QueryBuilder
  async findInscriptionsByEtudiant(etudiant_id: number): Promise<Inscription[]> {
    return this.inscriptionRepository
      .createQueryBuilder('inscription')
      .where('inscription.etudiant_id = :etudiant_id', { etudiant_id })
      .leftJoinAndSelect('inscription.cours', 'cours')
      .orderBy('cours.titre', 'ASC')
      .getMany();
  }

  async findInscriptionsByCours(cours_id: number): Promise<Inscription[]> {
    return this.inscriptionRepository
      .createQueryBuilder('inscription')
      .where('inscription.cours_id = :cours_id', { cours_id })
      .leftJoinAndSelect('inscription.etudiant', 'etudiant')
      .orderBy('etudiant.name', 'ASC')
      .getMany();
  }

  async findEtudiantsCours(cours_id: number): Promise<any[]> {
    return this.inscriptionRepository
      .createQueryBuilder('inscription')
      .select('etudiant.id', 'id')
      .addSelect('etudiant.name', 'name')
      .where('inscription.cours_id = :cours_id', { cours_id })
      .innerJoin('inscription.etudiant', 'etudiant')
      .getRawMany();
  }
}
