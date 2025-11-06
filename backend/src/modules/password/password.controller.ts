import { Body, Controller, Post } from '@nestjs/common';
import { PasswordService } from './password.service';

@Controller('password')
export class PasswordController {
  constructor(private readonly passwordService: PasswordService) { }

  @Post('validate')
  validate(@Body() body: { password: string }) {
    return this.passwordService.validatePassword(body.password);
  }
}
