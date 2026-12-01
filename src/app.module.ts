import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { CoursModule } from './cours/cours.module.js';
import { EtudiantModule } from './etudiant/etudiant.module.js';
import { InscriptionModule } from './inscription/inscription.module.js';
import { Etudiant } from './etudiant/entities/etudiant.entity.js';
import { Cours } from './cours/entities/cour.entity.js';
import { Inscription } from './inscription/entities/inscription.entity.js';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: ':memory:',
      entities: [Etudiant, Cours, Inscription],
      synchronize: true,
      logging: false,
    }),
    CoursModule,
    EtudiantModule,
    InscriptionModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
