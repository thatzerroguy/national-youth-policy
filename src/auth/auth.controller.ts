import {
  Body,
  Controller,
  Post,
  UsePipes,
  PipeTransform,
  ArgumentMetadata,
  BadRequestException,
  Get,
  Param,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { ZodSchema } from 'zod';
import { AuthService } from './auth.service';
import { RegisterDto, RegisterSchema } from './dto/register.dto';

export class ZodValidationPipe implements PipeTransform {
  constructor(private schema: ZodSchema) {}

  transform(value: unknown, _metadata: ArgumentMetadata) {
    try {
      const parsedValue = this.schema.parse(value);
      return parsedValue;
    } catch (error) {
      throw new BadRequestException(error);
    }
  }
}

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @Post('register')
  @ApiOperation({ summary: 'Register a new user' })
  @UsePipes(new ZodValidationPipe(RegisterSchema))
  async register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Get('user/:idcode')
  @ApiOperation({ summary: 'Get user by idcode' })
  async getUserByIdcode(@Param('idcode') idcode: string) {
    return this.authService.getUserByIdcode(idcode);
  }

  @Get('user/:id')
  @ApiOperation({ summary: 'Get user by id' })
  async getUserById(@Param('id') id: string) {
    return this.authService.getUserById(id);
  }

  @Get('user/:email')
  @ApiOperation({ summary: 'Get user by email' })
  async getUserByEmail(@Param('email') email: string) {
    return this.authService.getUserByEmail(email);
  }
}