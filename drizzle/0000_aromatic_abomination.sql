CREATE TABLE `audio_assets` (
	`id` text PRIMARY KEY NOT NULL,
	`learner_id` text NOT NULL,
	`object_key` text NOT NULL,
	`consent_version` text NOT NULL,
	`retention_until` text NOT NULL,
	`checksum` text NOT NULL,
	`status` text DEFAULT 'active' NOT NULL,
	`derived_object_keys_json` text DEFAULT '[]' NOT NULL,
	`deleted_at` text,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	FOREIGN KEY (`learner_id`) REFERENCES `learner_profiles`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `audio_assets_object_key_unique` ON `audio_assets` (`object_key`);--> statement-breakpoint
CREATE TABLE `audit_events` (
	`id` text PRIMARY KEY NOT NULL,
	`actor_identity_key` text NOT NULL,
	`action` text NOT NULL,
	`entity_type` text NOT NULL,
	`entity_id` text NOT NULL,
	`correlation_id` text NOT NULL,
	`detail_json` text DEFAULT '{}' NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE INDEX `audit_events_entity_idx` ON `audit_events` (`entity_type`,`entity_id`);--> statement-breakpoint
CREATE TABLE `curriculum_versions` (
	`id` text PRIMARY KEY NOT NULL,
	`semantic_version` text NOT NULL,
	`status` text NOT NULL,
	`content_json` text NOT NULL,
	`content_hash` text NOT NULL,
	`published_at` text,
	`retired_at` text,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE TABLE `learner_events` (
	`id` text PRIMARY KEY NOT NULL,
	`learner_id` text NOT NULL,
	`idempotency_key` text NOT NULL,
	`event_type` text NOT NULL,
	`curriculum_version_id` text NOT NULL,
	`node_id` text,
	`occurred_at` text NOT NULL,
	`payload_json` text DEFAULT '{}' NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	FOREIGN KEY (`learner_id`) REFERENCES `learner_profiles`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `learner_events_learner_idempotency_unique` ON `learner_events` (`learner_id`,`idempotency_key`);--> statement-breakpoint
CREATE INDEX `learner_events_learner_occurred_idx` ON `learner_events` (`learner_id`,`occurred_at`);--> statement-breakpoint
CREATE TABLE `learner_profiles` (
	`id` text PRIMARY KEY NOT NULL,
	`identity_key` text NOT NULL,
	`interface_locale` text DEFAULT 'en' NOT NULL,
	`explanation_locale` text DEFAULT 'en' NOT NULL,
	`active_path_id` text DEFAULT 'daily-life' NOT NULL,
	`curriculum_version_id` text NOT NULL,
	`daily_minutes` integer DEFAULT 20 NOT NULL,
	`preferences_json` text DEFAULT '{}' NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `learner_profiles_identity_key_unique` ON `learner_profiles` (`identity_key`);--> statement-breakpoint
CREATE TABLE `model_registry` (
	`id` text PRIMARY KEY NOT NULL,
	`capability` text NOT NULL,
	`provider` text NOT NULL,
	`model_version` text NOT NULL,
	`language` text NOT NULL,
	`state` text NOT NULL,
	`quality_score` integer NOT NULL,
	`latency_p95_ms` integer NOT NULL,
	`cost_micros` integer NOT NULL,
	`license` text NOT NULL,
	`privacy_class` text NOT NULL,
	`region` text NOT NULL,
	`rollback_model_id` text,
	`evaluation_json` text DEFAULT '{}' NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE TABLE `review_cards` (
	`id` text PRIMARY KEY NOT NULL,
	`learner_id` text NOT NULL,
	`content_id` text NOT NULL,
	`card_json` text NOT NULL,
	`due_at` text NOT NULL,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	FOREIGN KEY (`learner_id`) REFERENCES `learner_profiles`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `review_cards_learner_content_unique` ON `review_cards` (`learner_id`,`content_id`);--> statement-breakpoint
CREATE INDEX `review_cards_due_idx` ON `review_cards` (`learner_id`,`due_at`);