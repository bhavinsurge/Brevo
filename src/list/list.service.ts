import { Injectable } from '@nestjs/common';
import { CreateListDto } from 'src/Campaign/dto/campaign.dto';
import { PrismaService } from 'src/Prisma/prisma.service';

@Injectable()
export class ListService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateListDto) {
    return this.prisma.list.create({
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
    return this.prisma.list.findMany({ include: { users: true } });
  }

  async findOne(id: string) {
    return this.prisma.list.findUnique({
      where: { id },
      include: { users: true },
    });
  }

  async update(id: string, data: Partial<CreateListDto>) {
    // Note: For updating nested users, you'd need more logic.
    return this.prisma.list.update({
      where: { id },
      data: { name: data.name },
    });
  }

  async remove(id: string) {
    return this.prisma.list.delete({ where: { id } });
  }
}
