import { Inject, Injectable, Logger } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';
import { EmailService } from '../email.service';
import { join } from 'path';
import { FindUserByEmailUC } from 'src/usecase/src/find-user-by-email.usecase';
import { UserRepository } from 'src/repository/src/user.repository';

@Injectable()
export class EmailServiceImpl implements EmailService {
  private readonly logger = new Logger(EmailServiceImpl.name);
  private readonly findUserByEmailUC: FindUserByEmailUC;

  constructor(
    private readonly mailerService: MailerService,
    @Inject('UserRepository') private userRepository: UserRepository,
  ) {
    this.findUserByEmailUC = FindUserByEmailUC.getInstance();
  }

  async sendActivationEmail(
    email: string,
    activationCode: string,
    userName?: string,
  ): Promise<void> {
    try {
      await this.mailerService.sendMail({
        to: email,
        subject: 'Activa tu cuenta - Código de verificación',
        template: './activation',
        context: {
          userName: userName || 'Usuario',
          activationCode,
          email,
          year: new Date().getFullYear(),
        },
      });

      this.logger.log(`Activation email sent successfully to ${email}`);
    } catch (error) {
      this.logger.error(`Failed to send activation email to ${email}:`, error);
      throw new Error(`Failed to send activation email: ${error.message}`);
    }
  }

  async sendRestartPasswordEmail(email: string): Promise<void> {
    try {
      const user = await this.findUserByEmailUC.exec(
        this.userRepository,
        email,
      );

      await this.mailerService.sendMail({
        to: email,
        subject: 'Restablece tu contraseña',
        template: './restart-password',
        context: {
          userName: user.firstName || 'Usuario',
          email,
          year: new Date().getFullYear(),
        },
        attachments: [
          {
            filename: 'Croods-Party-Time.png', // nombre que se verá en el mail
            path: join(process.cwd(), 'src/templates/Croods-Party-Time.png'),
            cid: 'partyImage', // 👈 debe coincidir EXACTO con el .hbs
          },
        ],
      });

      this.logger.log(`Restart password email sent successfully to ${email}`);
    } catch (error) {
      this.logger.error(
        `Failed to send restart password email to ${email}:`,
        error,
      );
      throw new Error(
        `Failed to send restart password email: ${error.message}`,
      );
    }
  }
}
