import { Module } from '@nestjs/common';
import { SegmentService } from './segment.service';
import { SegmentController } from './segment.controller';
import { PrismaService } from 'src/Prisma/prisma.service';

@Module({
  controllers: [SegmentController],
  providers: [SegmentService, PrismaService],
})
export class SegmentModule {}
