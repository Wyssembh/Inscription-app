import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InscriptionService } from './inscription.service.js';
import { InscriptionController } from './inscription.controller.js';
import { Inscription } from './entities/inscription.entity.js';
import { EtudiantModule } from '../etudiant/etudiant.module.js';
import { CoursModule } from '../cours/cours.module.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([Inscription]),
    EtudiantModule,
    CoursModule,
  ],
  controllers: [InscriptionController],
  providers: [InscriptionService],
})
export class InscriptionModule {}
