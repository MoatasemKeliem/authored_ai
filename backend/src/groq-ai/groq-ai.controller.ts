import { Body, Controller, Post } from '@nestjs/common';
import { GroqAiService } from './groq-ai.service';
import { GroqRequestDto } from './groq-ai.dto';

@Controller('groq-ai')
export class GroqAiController {
    constructor(private groqAi: GroqAiService) { }

    @Post("generate-text")
    async getText(@Body() query: GroqRequestDto) {
        return await this.groqAi.groqAi(query.prompt)
    }
}