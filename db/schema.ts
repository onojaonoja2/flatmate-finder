import { sqliteTable, text, integer } from 'drizzle-orm/sqlite-core';

export const profiles = sqliteTable('profiles', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  fullName: text('full_name').notNull(),
  ageOrOccupation: text('age_or_occupation').notNull(),
  location: text('location').notNull(),
  bio: text('bio').notNull(),
  linkedInUrl: text('linked_in_url').notNull(),
  profileImage: text('profile_image').notNull(), // We'll store the UI Avatars URL here
});