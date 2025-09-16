import { Controller, Post, Body, Inject } from '@nestjs/common';
import { EmailService } from 'src/service/src/email.service';

@Controller('email-test')
export class EmailTestController {
  constructor(
    @Inject('EmailService') private readonly emailService: EmailService,
  ) {}

  @Post('restart-password')
  async sendRestartPassword(
    @Body('email') email: string,
    @Body('userName') userName?: string,
  ): Promise<{ message: string }> {
    await this.emailService.sendRestartPasswordEmail(email, userName);
    return { message: `Email de restablecimiento enviado a ${email}` };
  }
}
