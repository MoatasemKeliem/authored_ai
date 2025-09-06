import { Module } from '@nestjs/common';
import { GroqAiService } from './groq-ai.service';
import { GroqAiController } from './groq-ai.controller';

@Module({
  providers: [GroqAiService],
  controllers: [GroqAiController]
})
export class GroqAiModule {}
