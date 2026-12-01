import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { CoursService } from './cours.service.js';
import { CreateCourDto } from './dto/create-cour.dto.js';
import { UpdateCourDto } from './dto/update-cour.dto.js';
import { Cours } from './entities/cour.entity.js';

@ApiTags('Cours')
@Controller('cours')
export class CoursController {
  constructor(private readonly coursService: CoursService) {}

  @ApiOperation({ summary: 'Créer un nouveau cours' })
  @ApiResponse({
    status: 201,
    description: 'Cours créé avec succès',
    type: Cours,
    example: {
      id: 1,
      titre: 'TypeScript Avancé',
      coursEtudiants: [],
    },
  })
  @Post()
  create(@Body() createCourDto: CreateCourDto) {
    return this.coursService.create(createCourDto);
  }

  @ApiOperation({ summary: 'Récupérer tous les cours' })
  @ApiResponse({
    status: 200,
    description: 'Liste de tous les cours avec leurs inscriptions',
    type: [Cours],
  })
  @Get()
  findAll() {
    return this.coursService.findAll();
  }

  @ApiOperation({ summary: 'Récupérer un cours par son ID' })
  @ApiParam({
    name: 'id',
    description: 'ID du cours',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Cours trouvé avec ses inscriptions',
    type: Cours,
    example: {
      id: 1,
      titre: 'TypeScript Avancé',
      coursEtudiants: [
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
    },
  })
  @ApiResponse({
    status: 404,
    description: 'Cours non trouvé',
  })
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.coursService.findOne(+id);
  }

  @ApiOperation({ summary: 'Mettre à jour un cours' })
  @ApiParam({
    name: 'id',
    description: 'ID du cours',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Cours mis à jour',
    type: Cours,
  })
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateCourDto: UpdateCourDto) {
    return this.coursService.update(+id, updateCourDto);
  }

  @ApiOperation({ summary: 'Supprimer un cours' })
  @ApiParam({
    name: 'id',
    description: 'ID du cours',
    example: 1,
  })
  @ApiResponse({
    status: 200,
    description: 'Cours supprimé',
  })
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.coursService.remove(+id);
  }
}
