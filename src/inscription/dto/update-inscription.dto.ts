import { PartialType } from '@nestjs/mapped-types';
import { CreateInscriptionDto } from './create-inscription.dto.js';

export class UpdateInscriptionDto extends PartialType(CreateInscriptionDto) {}
