import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { InscriptionService } from './inscription.service.js';
import { CreateInscriptionDto } from './dto/create-inscription.dto.js';
import { UpdateInscriptionDto } from './dto/update-inscription.dto.js';
import { Inscription } from './entities/inscription.entity.js';

@ApiTags('Inscriptions')
@Controller('inscription')
export class InscriptionController {
  constructor(private readonly inscriptionService: InscriptionService) {}

  @ApiOperation({ summary: 'Créer une nouvelle inscription' })
  @ApiResponse({
    status: 201,
    description: 'Inscription créée avec succès',
    type: Inscription,
    example: {
      id: 1,
      date: '2024-01-15',
      etudiant_id: 1,
      cours_id: 1,
      etudiant: {
        id: 1,
        name: 'Jean Dupont',
      },
      cours: {
        id: 1,
        titre: 'TypeScript Avancé',
      },
    },
  })
  @ApiResponse({
    status: 409,
    description: 'L\'étudiant est déjà inscrit à ce cours',
  })
  @Post()
  create(@Body() createInscriptionDto: CreateInscriptionDto) {
    return this.inscriptionService.create(createInscriptionDto);
  }

  @ApiOperation({ summary: 'Récupérer toutes les inscriptions' })
  @ApiResponse({
    status: 200,
    description: 'Liste de toutes les inscriptions avec détails complets',
    type: [Inscription],
  })
  @Get()
  findAll() {
    return this.inscriptionService.findAll();
  }

  @ApiOperation({ summary: 'Récupérer les inscriptions d\'un étudiant' })
  @ApiParam({
    name: 'etudiant_id',
    description: 'ID de l\'étudiant',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Cours auxquels l\'étudiant est inscrit',
    type: [Inscription],
    example: [
      {
        id: 1,
        date: '2024-01-15',
        etudiant_id: 1,
        cours_id: 1,
        cours: {
          id: 1,
          titre: 'TypeScript Avancé',
        },
      },
      {
        id: 2,
        date: '2024-02-20',
        etudiant_id: 1,
        cours_id: 2,
        cours: {
          id: 2,
          titre: 'NestJS Basics',
        },
      },
    ],
  })
  @Get('etudiant/:etudiant_id')
  findInscriptionsByEtudiant(@Param('etudiant_id') etudiant_id: string) {
    return this.inscriptionService.findInscriptionsByEtudiant(+etudiant_id);
  }

  @ApiOperation({ summary: 'Récupérer la liste des étudiants d\'un cours (QueryBuilder)' })
  @ApiParam({
    name: 'cours_id',
    description: 'ID du cours',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Liste des étudiants inscrits au cours (utilise QueryBuilder)',
    example: [
      {
        id: 1,
        name: 'Jean Dupont',
      },
      {
        id: 2,
        name: 'Alice Martin',
      },
    ],
  })
  @Get('cours/:cours_id/etudiants')
  findEtudiantsCours(@Param('cours_id') cours_id: string) {
    return this.inscriptionService.findEtudiantsCours(+cours_id);
  }

  @ApiOperation({ summary: 'Récupérer les inscriptions d\'un cours' })
  @ApiParam({
    name: 'cours_id',
    description: 'ID du cours',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Étudiants inscrits au cours',
    type: [Inscription],
    example: [
      {
        id: 1,
        date: '2024-01-15',
        etudiant_id: 1,
        cours_id: 1,
        etudiant: {
          id: 1,
          name: 'Jean Dupont',
        },
      },
    ],
  })
  @Get('cours/:cours_id')
  findInscriptionsByCours(@Param('cours_id') cours_id: string) {
    return this.inscriptionService.findInscriptionsByCours(+cours_id);
  }

  @ApiOperation({ summary: 'Récupérer une inscription par son ID' })
  @ApiParam({
    name: 'id',
    description: 'ID de l\'inscription',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Inscription trouvée',
    type: Inscription,
  })
  @ApiResponse({
    status: 404,
    description: 'Inscription non trouvée',
  })
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.inscriptionService.findOne(+id);
  }

  @ApiOperation({ summary: 'Mettre à jour une inscription' })
  @ApiParam({
    name: 'id',
    description: 'ID de l\'inscription',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Inscription mise à jour',
    type: Inscription,
  })
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateInscriptionDto: UpdateInscriptionDto) {
    return this.inscriptionService.update(+id, updateInscriptionDto);
  }

  @ApiOperation({ summary: 'Supprimer une inscription' })
  @ApiParam({
    name: 'id',
    description: 'ID de l\'inscription',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Inscription supprimée',
  })
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.inscriptionService.remove(+id);
  }
}
