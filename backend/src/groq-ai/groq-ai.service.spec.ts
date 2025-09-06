import { Test, TestingModule } from '@nestjs/testing';
import { GroqAiService } from './groq-ai.service';

describe('GroqAiService', () => {
  let service: GroqAiService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GroqAiService],
    }).compile();

    service = module.get<GroqAiService>(GroqAiService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
