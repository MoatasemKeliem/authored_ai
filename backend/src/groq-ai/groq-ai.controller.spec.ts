import { Test, TestingModule } from '@nestjs/testing';
import { GroqAiController } from './groq-ai.controller';

describe('GroqAiController', () => {
  let controller: GroqAiController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GroqAiController],
    }).compile();

    controller = module.get<GroqAiController>(GroqAiController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
