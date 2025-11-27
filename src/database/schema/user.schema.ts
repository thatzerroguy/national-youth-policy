import {
  boolean,
  date,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
  smallint,
} from 'drizzle-orm/pg-core';
import { sql } from 'drizzle-orm';

export const userSchema = pgTable('users', {
  id: uuid('id')
    .default(sql`gen_random_uuid()`)
    .primaryKey(),
  organisation: text('organisation').notNull(),
  nin: varchar('nin', { length: 20 }).notNull().unique(),
  otp: text('otp'),
  name: text('name').notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  password: text('password').notNull(),
  phone: varchar('phone', { length: 20 }).notNull().unique(),
  dob: date('dob').notNull(),
  gender: text('gender').notNull(),
  state_of_origin: text('state_of_origin').notNull(),
  lga_of_origin: text('lga_of_origin').notNull(),
  idcode: text('idcode').unique(),
  state_of_residence: text('state_of_residence').notNull(),
  lga_of_residence: text('lga_of_residence').notNull(),
  disability: text('disability').notNull(),
  marital_status: text('marital_status').notNull(),
  level_of_education: text('level_of_education').notNull(),
  occupation_status: text('occupation_status').notNull(),
  skills_and_area_of_interest: text('skills_and_area_of_interest').notNull(),
  years_of_experience: smallint('years_of_experience').notNull(),
  terms: boolean('terms').notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});
