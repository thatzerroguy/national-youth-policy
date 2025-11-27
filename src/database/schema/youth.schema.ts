import { relations, sql } from 'drizzle-orm';
import { pgTable, text, uuid } from 'drizzle-orm/pg-core';
import { userSchema } from './user.schema';

export const youthSchema = pgTable('youth', {
  id: uuid('id')
    .default(sql`gen_random_uuid()`)
    .primaryKey(),
  user_id: uuid('user_id').references(() => userSchema.id, {
    onDelete: 'cascade',
  }),
  development_stakeholder: text('development_stakeholder').notNull(),
  reason: text('reason').notNull(),
  organization: text('organization').notNull(),
  youth_focused_organization: text('youth_focused_organization').notNull(),
  expectations: text('expectations').notNull(),
  outcomes: text('outcomes').notNull(),
  participated: text('participated').notNull(),
  benefitted: text('benefitted').notNull(),
  urgent_priority: text('urgent_priority').notNull(),
  state_of_origin: text('state_of_origin').notNull(),
  state_of_residence: text('state_of_residence').notNull(),
  lga_of_residence: text('lga_of_residence').notNull(),
  lga_of_origin: text('lga_of_origin').notNull(),
});

export const youthRelations = relations(youthSchema, ({ one }) => ({
  user: one(userSchema, {
    fields: [youthSchema.user_id],
    references: [userSchema.id],
  }),
}));
