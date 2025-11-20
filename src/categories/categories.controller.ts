import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Put,
  UseGuards,
  ParseIntPipe,
  NotFoundException,
} from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { AuthGuard } from '@nestjs/passport';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'))
  async create(@Body() createCategoryDto: CreateCategoryDto) {
    return this.categoriesService.create(createCategoryDto);
  }

  @Get()
  @UseGuards(AuthGuard('jwt'))
  async findAll() {
    return this.categoriesService.findAll();
  }
  @Get('default')
  @UseGuards(AuthGuard('jwt'))
  async getDefaultCategories() {
    return this.categoriesService.getDefaultCategories();
  }

  // Endpoint temporal para verificar categorías (sin autenticación)
  @Get('check/all')
  async checkAllCategories() {
    const categories = await this.categoriesService.findAll();
    return {
      total: categories.length,
      categories: categories.map((cat) => ({
        id: cat.id,
        name: cat.name,
        createdAt: cat.createdAt,
      })),
      message: categories.length === 0 
        ? 'No hay categorías en la base de datos. Usa GET /api/categories/init-default para crear categorías por defecto.'
        : `Se encontraron ${categories.length} categoría(s) en la base de datos.`,
    };
  }

  // Endpoint temporal para inicializar categorías por defecto (sin autenticación)
  @Get('init-default')
  async initDefaultCategories() {
    const categories = await this.categoriesService.getDefaultCategories();
    return {
      success: true,
      total: categories.length,
      categories: categories.map((cat) => ({
        id: cat.id,
        name: cat.name,
      })),
      message: `Se crearon/inicializaron ${categories.length} categoría(s) por defecto.`,
    };
  }

  @Get(':id')
  @UseGuards(AuthGuard('jwt'))
  async findOne(@Param('id', ParseIntPipe) id: number) {
    const category = await this.categoriesService.findOne(id);
    if (!category) {
      throw new NotFoundException(`Categoría con ID ${id} no encontrada`);
    }
    return category;
  }

  @Put(':id')
  @UseGuards(AuthGuard('jwt'))
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCategoryDto: UpdateCategoryDto,
  ) {
    return this.categoriesService.update(id, updateCategoryDto);
  }

  @Delete(':id')
  @UseGuards(AuthGuard('jwt'))
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.categoriesService.remove(id);
  }
}
