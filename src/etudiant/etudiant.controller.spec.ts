import { Test, TestingModule } from '@nestjs/testing';
import { EtudiantController } from './etudiant.controller.js';
import { EtudiantService } from './etudiant.service.js';

describe('EtudiantController', () => {
  let controller: EtudiantController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EtudiantController],
      providers: [EtudiantService],
    }).compile();

    controller = module.get<EtudiantController>(EtudiantController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
