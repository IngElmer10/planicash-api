import { IsEmail, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class SendContactDto {
  @IsNotEmpty({ message: 'El nombre es requerido' })
  @IsString()
  @MaxLength(100)
  name: string;

  @IsNotEmpty({ message: 'El email es requerido' })
  @IsEmail({}, { message: 'Email inválido' })
  email: string;

  @IsNotEmpty({ message: 'El asunto es requerido' })
  @IsString()
  @MaxLength(200)
  subject: string;

  @IsNotEmpty({ message: 'El mensaje es requerido' })
  @IsString()
  @MaxLength(2000)
  message: string;
}
