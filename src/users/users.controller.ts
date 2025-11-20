import {
  Controller,
  Get,
  Put,
  Body,
  UseGuards,
  Request,
  BadRequestException,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './users.entity';
import * as bcrypt from 'bcrypt';
import { Request as ExpressRequest } from 'express';

interface RequestWithUser extends ExpressRequest {
  user: User;
}

@Controller('users')
@UseGuards(AuthGuard('jwt'))
export class UsersController {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  @Get('profile')
  async getProfile(@Request() req: RequestWithUser) {
    // req.user ya es el objeto User completo devuelto por JwtStrategy
    const user = await this.usersRepository.findOne({
      where: { id: req.user.id },
    });

    if (!user) {
      throw new BadRequestException('Usuario no encontrado');
    }

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  @Put('profile')
  async updateProfile(@Request() req: RequestWithUser, @Body() updateData: any) {
    // req.user ya es el objeto User completo devuelto por JwtStrategy
    const user = await this.usersRepository.findOne({
      where: { id: req.user.id },
    });

    if (!user) {
      throw new BadRequestException('Usuario no encontrado');
    }

    // Actualizar nombre si se proporciona
    if (updateData.nombre !== undefined) {
      user.nombre = updateData.nombre;
    }

    // Actualizar foto de perfil si se proporciona
    if (updateData.fotoPerfil !== undefined) {
      user.fotoPerfil = updateData.fotoPerfil;
    }

    // Actualizar contraseña si se proporciona
    if (updateData.newPassword) {
      if (!updateData.currentPassword) {
        throw new BadRequestException(
          'Debes proporcionar tu contraseña actual',
        );
      }

      // Verificar contraseña actual
      const isPasswordValid = await bcrypt.compare(
        updateData.currentPassword,
        user.password,
      );

      if (!isPasswordValid) {
        throw new BadRequestException('Contraseña actual incorrecta');
      }

      // Validar nueva contraseña
      if (updateData.newPassword.length < 6) {
        throw new BadRequestException(
          'La nueva contraseña debe tener al menos 6 caracteres',
        );
      }

      // Hashear y guardar nueva contraseña
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(updateData.newPassword, salt);
    }

    // Actualizar modo noche si se proporciona
    if (updateData.modoNocheActivo !== undefined) {
      user.modoNocheActivo = updateData.modoNocheActivo;
    }

    await this.usersRepository.save(user);

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
}

