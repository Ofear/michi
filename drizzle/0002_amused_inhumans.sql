CREATE TABLE `assessment_submissions` (
	`id` text PRIMARY KEY NOT NULL,
	`learner_id` text NOT NULL,
	`assessment_id` text NOT NULL,
	`curriculum_version_id` text NOT NULL,
	`status` text DEFAULT 'draft' NOT NULL,
	`evidence_json` text DEFAULT '{}' NOT NULL,
	`decision_json` text,
	`reviewer_identity_key` text,
	`submitted_at` text,
	`decided_at` text,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	FOREIGN KEY (`learner_id`) REFERENCES `learner_profiles`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `assessment_submissions_learner_assessment_unique` ON `assessment_submissions` (`learner_id`,`assessment_id`,`curriculum_version_id`);--> statement-breakpoint
CREATE INDEX `assessment_submissions_status_idx` ON `assessment_submissions` (`status`,`submitted_at`);