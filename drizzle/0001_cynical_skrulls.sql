CREATE TABLE `authorization_grants` (
	`id` text PRIMARY KEY NOT NULL,
	`identity_key` text NOT NULL,
	`role` text NOT NULL,
	`granted_by_identity_key` text NOT NULL,
	`revoked_at` text,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `authorization_grants_identity_role_unique` ON `authorization_grants` (`identity_key`,`role`);