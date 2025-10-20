CREATE TABLE `profiles` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`full_name` text NOT NULL,
	`age_or_occupation` text NOT NULL,
	`location` text NOT NULL,
	`bio` text NOT NULL,
	`linked_in_url` text NOT NULL,
	`profile_image` text NOT NULL
);
