import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { SendContactDto } from './dto/send-contact.dto';

@Injectable()
export class ContactService {
  private transporter: nodemailer.Transporter;

  constructor(private configService: ConfigService) {
    // Configuración del transporter de nodemailer
    this.transporter = nodemailer.createTransport({
      host: this.configService.get('SMTP_HOST', 'smtp.gmail.com'),
      port: this.configService.get('SMTP_PORT', 587),
      secure: false, // true para 465, false para otros puertos
      auth: {
        user: this.configService.get('SMTP_USER'), // Tu email
        pass: this.configService.get('SMTP_PASS'), // Tu contraseña de aplicación
      },
    });
  }

  async sendContactEmail(sendContactDto: SendContactDto) {
    const { name, email, subject, message } = sendContactDto;

    // Email que recibirás tú
    const mailOptions = {
      from: `"${name}" <${this.configService.get('SMTP_USER')}>`,
      to: this.configService.get('CONTACT_EMAIL', 'soporte@firstmillion.com'), // Tu email destino
      subject: `Contacto Web: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #667eea;">Nuevo mensaje de contacto</h2>
          <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px;">
            <p><strong>Nombre:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Asunto:</strong> ${subject}</p>
            <hr style="border: 1px solid #ddd;">
            <p><strong>Mensaje:</strong></p>
            <p style="white-space: pre-wrap;">${message}</p>
          </div>
          <p style="color: #666; font-size: 12px; margin-top: 20px;">
            Este email fue enviado desde el formulario de contacto de FirstMillion Systems
          </p>
        </div>
      `,
      replyTo: email, // Para que puedas responder directamente
    };

    try {
      await this.transporter.sendMail(mailOptions);
      return { success: true, message: 'Email enviado correctamente' };
    } catch (error) {
      console.error('Error enviando email:', error);
      throw new Error('Error al enviar el email');
    }
  }
}
