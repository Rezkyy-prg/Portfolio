import { sqliteTable, integer, text } from 'drizzle-orm/sqlite-core';

export const testimonials = sqliteTable('testimonials', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  name: text('name').notNull(),
  handle: text('handle'),
  role: text('role'),
  message: text('message').notNull(),
  // pending | approved | rejected
  status: text('status').notNull().default('pending'),
  createdAt: integer('created_at').notNull(),
});

export type Testimonial = typeof testimonials.$inferSelect;
export type NewTestimonial = typeof testimonials.$inferInsert;
