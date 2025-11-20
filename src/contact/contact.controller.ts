import { Body, Controller, Post } from '@nestjs/common';
import { ContactService } from './contact.service';
import { SendContactDto } from './dto/send-contact.dto';

@Controller('contact')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Post('send')
  async sendContact(@Body() sendContactDto: SendContactDto) {
    return this.contactService.sendContactEmail(sendContactDto);
  }
}
