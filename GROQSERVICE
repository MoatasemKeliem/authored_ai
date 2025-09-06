import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import Groq from 'groq-sdk';

@Injectable()
export class GroqAiService {
    private groq: Groq

    constructor() {
        this.groq = new Groq({ apiKey: process.env.GROQ_API_KEY })
    }


    async getGroqChatCompletion(prompt: string) {
        try {
            return this.groq.chat.completions.create({
                messages: [
                    {
                        role: "user",
                        content: `You're an author. Can you write an long and educational text about ${prompt} `,
                    },
                ],
                model: 'llama-3.3-70b-versatile',
            });
        } catch (error) {
            throw new HttpException("Couldn't get text", HttpStatus.BAD_REQUEST)
        }

    }

    async groqAi(prompt: string): Promise<string> {
        const chatCompletion = await this.getGroqChatCompletion(prompt);
        const content = chatCompletion.choices[0]?.message?.content || "";
        return content
    }
}
