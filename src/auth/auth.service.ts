import { HttpException, HttpStatus, Inject, Injectable } from '@nestjs/common';
import { RegisterDto } from './dto/register.dto';
import { Logger } from '@nestjs/common';
import { DrizzleDatabase } from 'src/database/database.types';
import { eq } from 'drizzle-orm';
import { userSchema } from 'src/database/schema';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);
  constructor(@Inject('DRIZZLE') private readonly db: DrizzleDatabase) {}

  async register(dto: RegisterDto) {
    try {
      // Check if email is already registered
      const existingEmail = await this.db.query.userSchema.findFirst({
        where: eq(userSchema.email, dto.email),
      });
      if (existingEmail) {
        throw new HttpException(
          'Email already registered',
          HttpStatus.BAD_REQUEST,
        );
      }

      // Hash password
      dto.password = await bcrypt.hash(dto.password, 10);

      // Generate five digits and append to 'UB-2025'
      const digits = Math.floor(10000 + Math.random() * 90000);
      const idcode = `UB-2025-${digits}`;

      // Create user
      const [user] = await this.db
        .insert(userSchema)
        .values({
          ...dto,
          idcode: idcode,
          created_at: new Date(),
        })
        .returning({
          id: userSchema.id,
          email: userSchema.email,
          idcode: userSchema.idcode,
        });

      return {
        message: 'User registration successful',
        user: {
          id: user.id,
          email: user.email,
          idcode: user.idcode,
        },
      };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      this.logger.error(error);
      throw new HttpException(
        'Internal Server Error',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getUserById(id: string) {
    const user = await this.db.query.userSchema.findFirst({
      where: eq(userSchema.id, id),
    });
    if (!user) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    }
    return user;
  }

  async getUserByEmail(email: string) {
    const user = await this.db.query.userSchema.findFirst({
      where: eq(userSchema.email, email),
    });
    if (!user) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    }
    return user;
  }

  async getUserByIdcode(idcode: string) {
    const user = await this.db.query.userSchema.findFirst({
      where: eq(userSchema.idcode, idcode),
    });
    if (!user) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    }
    return user;
  }

}
