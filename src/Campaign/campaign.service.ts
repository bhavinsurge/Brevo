import { Injectable } from '@nestjs/common';
import { CampaignType } from '@prisma/client';
import { CreateCampaignDto } from './dto/campaign.dto';
import { PrismaService } from 'src/Prisma/prisma.service';
import { BrevoService } from 'src/brevo/brevo.service';

@Injectable()
export class CampaignService {
  constructor(
    private prisma: PrismaService,
    private brevoService: BrevoService,
  ) {}
  async create(data: CreateCampaignDto) {
    return this.prisma.campaign.create({ data });
  }

  async findAll() {
    return this.prisma.campaign.findMany();
  }

  async findOne(id: string) {
    return this.prisma.campaign.findUnique({ where: { id } });
  }

  async update(id: string, data: Partial<CreateCampaignDto>) {
    return this.prisma.campaign.update({ where: { id }, data });
  }

  async remove(id: string) {
    return this.prisma.campaign.delete({ where: { id } });
  }

  async sendCampaignEmail(campaignId: string, recipientEmail: string) {
    const campaign = await this.prisma.campaign.findUnique({
      where: { id: campaignId },
    });
    if (!campaign) throw new Error('Campaign not found');

    return this.brevoService.sendCampaignEmail(
      campaign.fromEmail,
      campaign.fromCompanyName,
      recipientEmail,
      campaign.subjectLine,
      campaign.bodyHtml,
      campaign.bodyText,
    );
  }
}
