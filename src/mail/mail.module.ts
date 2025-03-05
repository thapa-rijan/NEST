import { Module } from '@nestjs/common';
import { MailerModule } from '@nestjs-modules/mailer';
import { MailService } from './mail.service';
import { NotificationsController } from './mail.controller';

@Module({
  imports: [
    MailerModule.forRoot({
      transport: {
        host: 'smtp.gmail.com',
        port: 587,
        secure: false,
        auth: {
          user: 'rijan4568@gmail.com',
          pass: 'mgaf jbkr pnux mexh',
        },
      },
    }),
  ],
  providers: [MailService],
  exports: [MailService],
  controllers: [NotificationsController],
})
export class MailModule {}
