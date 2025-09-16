import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { User } from './entity/src/schema/user.schema';
import { ConfigModule } from '@nestjs/config';
import { CreateUserController } from './interface/src/controller/create-user.controller';
import { UserServiceImpl } from './service/src/implementation/user.service.impl';
import { UserPostgresRepository } from './repository/src/implementation/user-mongo.repository';
import { AppService } from './app.service';
import { createUserWithGoogleController } from './interface/src/controller/auth.controller';
import { UpdateUserByIdController } from './interface/src/controller/update-user-by-id.controller';
import { FindUserByIdController } from './interface/src/controller/find-user-by-id.controller';
import { GamesMongoRepository } from './repository/src/implementation/games-mongo.repository';
import { GameServiceImpl } from './service/src/implementation/game.service.impl';
import { CreateGameController } from './interface/src/controller/create-game.controller';
import { GlobalConfigModule } from 'config.module';
import { DatabaseModule } from 'database.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PostgresRepository } from 'core/repository/posgresql/common';
import { AuthServiceImpl } from './service/src/implementation/auth.service.impl';
import { Games } from './entity/src/schema/games.schema';
import { EmailServiceImpl } from './service/src/implementation/email.service.impl';
import { MailerModule } from '@nestjs-modules/mailer';
import { HandlebarsAdapter } from '@nestjs-modules/mailer/dist/adapters/handlebars.adapter';
import { join } from 'path';
import { EmailTestController } from './interface/src/controller/send-email-restart-password.controller';
import { ChangePasswordController } from './interface/src/controller/chage-password.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    MailerModule.forRootAsync({
      useFactory: () => ({
        transport: {
          host: process.env.MAIL_HOST,
          port: parseInt(process.env.MAIL_PORT || '587'),
          secure: process.env.MAIL_SECURE === 'true',
          auth: {
            user: process.env.MAIL_USER,
            pass: process.env.MAIL_PASS,
          },
        },
        defaults: {
          from: `"${process.env.MAIL_FROM_NAME}" <${process.env.MAIL_FROM}>`,
        },
        template: {
          dir: join(process.cwd(), 'src', 'templates'),
          adapter: new HandlebarsAdapter(),
          options: {
            strict: true,
          },
        },
      }),
    }),

    TypeOrmModule.forFeature([User, Games]),
    GlobalConfigModule, // Configuración global
    DatabaseModule, // Conexión a DB
    //MongooseModule.forFeature([{ name: 'User', schema: UserSchema }]),
    //MongooseModule.forFeature([{ name: 'Games', schema: GamesSchema }]),
    //MongoRepository,
  ],
  controllers: [
    AppController,
    CreateUserController,
    createUserWithGoogleController,
    UpdateUserByIdController,
    FindUserByIdController,
    CreateGameController,
    EmailTestController,
    ChangePasswordController,
  ],
  providers: [
    AppService,
    PostgresRepository,
    {
      provide: 'UserService',
      useClass: UserServiceImpl,
    },
    {
      provide: 'UserRepository',
      useClass: UserPostgresRepository,
    },
    {
      provide: 'AuthService',
      useClass: AuthServiceImpl,
    },
    {
      provide: 'GameService',
      useClass: GameServiceImpl,
    },
    {
      provide: 'GamesRepository',
      useClass: GamesMongoRepository,
    },
    {
      provide: 'EmailService',
      useClass: EmailServiceImpl,
    },
  ],
})
export class AppModule {}
