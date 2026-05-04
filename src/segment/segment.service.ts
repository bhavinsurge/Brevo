import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/Prisma/prisma.service';
import { CreateSegmentDto } from './dto/create-segment.dto';

@Injectable()
export class SegmentService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateSegmentDto) {
    return this.prisma.segment.create({
      data: {
        name: data.name,
        users: {
          create:
            data.users?.map((user) => ({
              CONTACT_ID: user.CONTACT_ID,
              EMAIL: user.EMAIL,
              FIRSTNAME: user.FIRSTNAME,
              LASTNAME: user.LASTNAME,
              SMS: user.SMS,
              LANDLINE_NUMBER: user.LANDLINE_NUMBER,
              WHATSAPP: user.WHATSAPP,
              INTERESTS: user.INTERESTS,
            })) || [],
        },
      },
      include: { users: true },
    });
  }

  async findAll() {
    return this.prisma.segment.findMany({ include: { users: true } });
  }

  async findOne(id: string) {
    return this.prisma.segment.findUnique({
      where: { id },
      include: { users: true },
    });
  }

  async update(id: string, data: Partial<CreateSegmentDto>) {
    return this.prisma.segment.update({
      where: { id },
      data: { name: data.name },
    });
  }

  async remove(id: string) {
    return this.prisma.segment.delete({ where: { id } });
  }
}
