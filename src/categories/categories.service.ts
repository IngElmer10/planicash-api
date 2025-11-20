import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './categories.entity';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private categoryRepository: Repository<Category>,
  ) {}

  async create(createCategoryDto: CreateCategoryDto): Promise<Category> {
    const newCategory = this.categoryRepository.create(createCategoryDto);
    return this.categoryRepository.save(newCategory);
  }

  async findAll(): Promise<Category[]> {
    return this.categoryRepository.find();
  }

  async findOne(id: number): Promise<Category> {
    const category = await this.categoryRepository.findOne({ where: { id } });
    if (!category) {
      throw new NotFoundException(`Categoría con ID ${id} no encontrada`);
    }
    return category;
  }

  async update(
    id: number,
    updateCategoryDto: UpdateCategoryDto,
  ): Promise<Category> {
    const category = await this.findOne(id);
    this.categoryRepository.merge(category, updateCategoryDto);
    return this.categoryRepository.save(category);
  }

  async remove(id: number): Promise<{ message: string }> {
    const category = await this.findOne(id);
    await this.categoryRepository.remove(category);
    return { message: `Categoría con ID ${id} eliminada exitosamente` };
  }

  async getDefaultCategories(): Promise<Category[]> {
    const defaultCategories = [
      { name: 'Alimentación', type: 'gasto' },
      { name: 'Transporte', type: 'gasto' },
      { name: 'Servicios', type: 'gasto' },
      { name: 'Entretenimiento', type: 'gasto' },
      { name: 'Salud', type: 'gasto' },
      { name: 'Educación', type: 'gasto' },
      { name: 'Vivienda', type: 'gasto' },
      { name: 'Ropa', type: 'gasto' },
      { name: 'Otros', type: 'gasto' },
    ];

    const existingCategories = await this.categoryRepository.find();

    // Verificar qué categorías por defecto no existen aún
    const categoriesToCreate = defaultCategories
      .filter((cat) => !existingCategories.some((existing) => existing.name === cat.name))
      .map((cat) => this.categoryRepository.create({ 
        name: cat.name, 
        type: cat.type,
        esPorDefecto: true 
      }));

    if (categoriesToCreate.length > 0) {
      await this.categoryRepository.save(categoriesToCreate);
    }

    // Marcar las existentes como por defecto si no lo están
    for (const defaultCat of defaultCategories) {
      const existing = existingCategories.find(cat => cat.name === defaultCat.name);
      if (existing && !existing.esPorDefecto) {
        existing.esPorDefecto = true;
        existing.type = defaultCat.type;
        await this.categoryRepository.save(existing);
      }
    }

    return this.categoryRepository.find();
  }
}
