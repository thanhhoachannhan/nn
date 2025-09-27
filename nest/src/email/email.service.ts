import { Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';

export interface EmailData {
  to: string | string[];
  subject: string;
  template?: string;
  context?: Record<string, any>;
  text?: string;
}

@Injectable()
export class EmailService {
  constructor(private mailerService: MailerService) {}

  async sendMail(emailData: EmailData): Promise<void> {
    await this.mailerService.sendMail({
      to: emailData.to,
      subject: emailData.subject,
      text: emailData.text,
      template: emailData.template,
      context: emailData.context,
    });
  }

  async sendActivationMail(email: string, name: string, activationCode: string): Promise<void> {
    await this.sendMail({
      to: email,
      subject: 'Kích hoạt tài khoản tại hệ thống',
      template: 'register',
      context: {
        name: name || email,
        activationCode: activationCode
      }
    });
  }

  async sendPasswordResetMail(email: string, name: string, resetCode: string): Promise<void> {
    await this.sendMail({
      to: email,
      subject: 'Thay đổi mật khẩu tài khoản tại hệ thống',
      template: 'register',
      context: {
        name: name || email,
        activationCode: resetCode
      }
    });
  }
}