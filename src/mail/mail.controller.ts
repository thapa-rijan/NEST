import { Controller, Post, Body } from '@nestjs/common';
import { MailService } from './mail.service';
import { ApiTags, ApiOperation, ApiBody } from '@nestjs/swagger';
import { SendEmailDto } from './dto/mail.dto';

@Controller('notifications')
@ApiTags('notifications')
export class NotificationsController {
  constructor(private readonly mailService: MailService) {}

  @Post('email')
  @ApiOperation({ summary: 'Send an email notification' })
  @ApiBody({
    description: 'Email details including recipient, subject, and body content',
    type: SendEmailDto,
  })
  async sendEmailNotification(@Body() sendEmailDto: SendEmailDto) {
    const { email, subject, body } = sendEmailDto;
    await this.mailService.sendEmail(email, subject, body);
    return { message: 'Email sent successfully' };
  }
}
