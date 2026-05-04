import { Injectable, Logger } from '@nestjs/common';
import * as SibApiV3Sdk from 'sib-api-v3-sdk';

@Injectable()
export class BrevoService {
  private apiInstance: SibApiV3Sdk.TransactionalEmailsApi;
  private logger = new Logger(BrevoService.name);

  constructor() {
    const defaultClient = SibApiV3Sdk.ApiClient.instance;
    const apiKey = defaultClient.authentications['api-key'];
    apiKey.apiKey = process.env.BREVO_API_KEY; // your Brevo API key here

    this.apiInstance = new SibApiV3Sdk.TransactionalEmailsApi();
  }

  async sendCampaignEmail(
    fromEmail: string,
    fromName: string,
    toEmail: string,
    subject: string,
    htmlContent: string,
    textContent?: string,
  ) {
    const sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail();

    sendSmtpEmail.sender = { email: fromEmail, name: fromName };
    sendSmtpEmail.to = [{ email: toEmail }];
    sendSmtpEmail.subject = subject;
    sendSmtpEmail.htmlContent = htmlContent;
    if (textContent) sendSmtpEmail.textContent = textContent;

    try {
      const response = await this.apiInstance.sendTransacEmail(sendSmtpEmail);
      this.logger.log(`Email sent: ${response.messageId}`);
      return response;
    } catch (error) {
      this.logger.error('Error sending email:', error);
      throw error;
    }
  }
}
