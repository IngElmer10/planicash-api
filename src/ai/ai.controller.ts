/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import {
  Controller,
  Post,
  Body,
  UseGuards,
  Request,
  Get,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AiService } from './ai.service';

@Controller('ai')
export class AiController {
  constructor(private aiService: AiService) {}

  @Post('process-transaction')
  @UseGuards(AuthGuard('jwt'))
  async processTransaction(
    @Body() data: { text: string; accountId: number },
    @Request() req,
  ) {
    try {
      const userId = req.user.id || req.user.sub;
      return await this.aiService.processTransactionFromText(
        data.text,
        userId,
        data.accountId,
      );
    } catch (error) {
      // Re-lanzar el error para que NestJS lo maneje correctamente
      throw error;
    }
  }
  //Metodo para obtener 3 sugerencias en base a los datos del usuario
  @Get('suggestions')
  @UseGuards(AuthGuard('jwt'))
  async getSuggestions(@Request() req) {
    const userId = req.user.id || req.user.sub;
    return this.aiService.getSuggestions(userId);
  }

  // Endpoint público para el chatbot de la landing page
  @Post('chatbot')
  async chatBot(@Body() data: { message: string; systemPrompt?: string }) {
    return {
      response: await this.aiService.chatBot(
        data.message,
        data.systemPrompt,
      ),
    };
  }
}
