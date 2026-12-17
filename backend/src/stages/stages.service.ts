import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateStageDto } from './dto/create-stage.dto';
import { UpdateStageDto } from './dto/update-stage.dto';

@Injectable()
export class StagesService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.stage.findMany({ orderBy: { id: 'desc' } });
  }

  async findOne(id: number) {
    const stage = await this.prisma.stage.findUnique({ where: { id } });
    if (!stage) throw new NotFoundException(`Le stage ${id} n'existe pas.`);
    return stage;
  }

  create(dto: CreateStageDto) {
    return this.prisma.stage.create({ data: dto });
  }

  async update(id: number, dto: UpdateStageDto) {
    await this.findOne(id);
    return this.prisma.stage.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.stage.delete({ where: { id } });
  }
}
