import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { EtudiantService } from './etudiant.service.js';
import { CreateEtudiantDto } from './dto/create-etudiant.dto.js';
import { UpdateEtudiantDto } from './dto/update-etudiant.dto.js';
import { Etudiant } from './entities/etudiant.entity.js';

@ApiTags('Etudiants')
@Controller('etudiant')
export class EtudiantController {
  constructor(private readonly etudiantService: EtudiantService) {}

  @ApiOperation({ summary: 'Créer un nouvel étudiant' })
  @ApiResponse({
    status: 201,
    description: 'Étudiant créé avec succès',
    type: Etudiant,
    example: {
      id: 1,
      name: 'Jean Dupont',
      coursEtudiants: [],
    },
  })
  @ApiResponse({
    status: 400,
    description: 'Données invalides',
  })
  @Post()
  create(@Body() createEtudiantDto: CreateEtudiantDto) {
    return this.etudiantService.create(createEtudiantDto);
  }

  @ApiOperation({ summary: 'Récupérer tous les étudiants' })
  @ApiResponse({
    status: 200,
    description: 'Liste de tous les étudiants avec leurs inscriptions',
    type: [Etudiant],
    example: [
      {
        id: 1,
        name: 'Jean Dupont',
        coursEtudiants: [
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
        ],
      },
    ],
  })
  @Get()
  findAll() {
    return this.etudiantService.findAll();
  }

  @ApiOperation({ summary: 'Récupérer un étudiant par son ID' })
  @ApiParam({
    name: 'id',
    description: 'ID de l\'étudiant',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Étudiant trouvé avec ses inscriptions',
    type: Etudiant,
    example: {
      id: 1,
      name: 'Jean Dupont',
      coursEtudiants: [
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
      ],
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Étudiant non trouvé',
  })
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.etudiantService.findOne(+id);
  }

  @ApiOperation({ summary: 'Mettre à jour un étudiant' })
  @ApiParam({
    name: 'id',
    description: 'ID de l\'étudiant',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Étudiant mis à jour',
    type: Etudiant,
  })
  @ApiResponse({
    status: 404,
    description: 'Étudiant non trouvé',
  })
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateEtudiantDto: UpdateEtudiantDto) {
    return this.etudiantService.update(+id, updateEtudiantDto);
  }

  @ApiOperation({ summary: 'Supprimer un étudiant' })
  @ApiParam({
    name: 'id',
    description: 'ID de l\'étudiant',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Étudiant supprimé',
  })
  @ApiResponse({
    status: 404,
    description: 'Étudiant non trouvé',
  })
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.etudiantService.remove(+id);
  }
}
