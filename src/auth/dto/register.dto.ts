import { ApiProperty } from '@nestjs/swagger';
import z from 'zod';

export const RegisterSchema = z.object({
  organisation: z.string(),
  nin: z.string().length(20).nonoptional('NIN is required'),
  otp: z.string().optional(),
  name: z.string(),
  email: z.email({ pattern: z.regexes.email }).nonoptional('Email is required'),
  password: z.string(),
  phone: z.string().nonoptional('Phone is required'),
  dob: z.string().nonoptional('Date of birth is required'),
  gender: z.string().nonoptional('Gender is required'),
  state_of_origin: z.string().nonoptional('State is required'),
  lga_of_origin: z.string().nonoptional('Local government area is required'),
  state_of_residence: z.string().nonoptional('State of residence is required'),
  lga_of_residence: z
    .string()
    .nonoptional('Local government area of residence is required'),
  disability: z.string().nonoptional('Disability is required'),
  marital_status: z.string().nonoptional('Marital status is required'),
  level_of_education: z.string().nonoptional('Level of education is required'),
  occupation_status: z.string().nonoptional('Occupation status is required'),
  skills_and_area_of_interest: z
    .string()
    .nonoptional('Skills and area of interest is required'),
  years_of_experience: z
    .int()
    .min(0)
    .nonoptional('Years of experience is required'),
  terms: z
    .boolean()
    .default(false)
    .nonoptional('Terms and conditions are required'),
});

export class RegisterDto {
  @ApiProperty({
    description: 'The users organisation',
    example: 'NGO',
    type: String,
  })
  organisation: string;

  @ApiProperty({
    description: 'The users national identification number',
    example: '12345678901234567890',
    type: String,
    maxLength: 20,
  })
  nin: string;

  @ApiProperty({
    description: 'The users one-time password',
    example: '123456',
    type: String,
    required: false,
  })
  otp?: string;

  @ApiProperty({
    description: 'The users full name',
    example: 'John Doe',
    type: String,
  })
  name: string;

  @ApiProperty({
    description: 'The users email address',
    example: 'john.doe@example.com',
    type: String,
  })
  email: string;

  @ApiProperty({
    description: 'The users password',
    example: 'SecurePassword123!',
    type: String,
  })
  password: string;

  @ApiProperty({
    description: 'The users phone number',
    example: '+2348012345678',
    type: String,
    maxLength: 20,
  })
  phone: string;

  @ApiProperty({
    description: 'The users date of birth',
    example: '1995-01-15',
    type: String,
  })
  dob: string;

  @ApiProperty({
    description: 'The users gender',
    example: 'Male',
    type: String,
  })
  gender: string;

  @ApiProperty({
    description: 'The users state of origin',
    example: 'Lagos',
    type: String,
  })
  state_of_origin: string;

  @ApiProperty({
    description: 'The users local government area of origin',
    example: 'Ikeja',
    type: String,
  })
  lga_of_origin: string;

  @ApiProperty({
    description: 'The users state of residence',
    example: 'Lagos',
    type: String,
  })
  state_of_residence: string;

  @ApiProperty({
    description: 'The users local government area of residence',
    example: 'Ikeja',
    type: String,
  })
  lga_of_residence: string;

  @ApiProperty({
    description: 'The users disability',
    example: 'None',
    type: String,
  })
  disability: string;

  @ApiProperty({
    description: 'The users marital status',
    example: 'Single',
    type: String,
  })
  marital_status: string;

  @ApiProperty({
    description: 'The users level of education',
    example: 'Bachelors degree',
    type: String,
  })
  level_of_education: string;

  @ApiProperty({
    description: 'The users occupation status',
    example: 'Employed',
    type: String,
  })
  occupation_status: string;

  @ApiProperty({
    description: 'The users skills and area of interest',
    example: 'Programming, Design',
    type: String,
  })
  skills_and_area_of_interest: string;

  @ApiProperty({
    description: 'The users years of experience',
    example: '5',
    type: Number,
  })
  years_of_experience: number;

  @ApiProperty({
    description: 'The users terms and conditions',
    example: true,
    type: Boolean,
  })
  terms: boolean;
}
