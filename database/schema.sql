-- =====================================================================
-- Grexotix Edutech LLP - Official Website Database Schema (MySQL 8 / MariaDB 10.6+)
-- Charset: utf8mb4 for full Unicode & international character support
-- Import via cPanel -> phpMyAdmin after creating your database
-- =====================================================================

SET NAMES utf8mb4;
SET time_zone = '+05:30';

-- 1. Enquiries Table (Contact, Quote, Campus to Corporate Training, Events, Careers, Internships)
CREATE TABLE IF NOT EXISTS `enquiries` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `reference_code` VARCHAR(32) NOT NULL,
  `enquiry_type` ENUM('CONTACT', 'QUOTE', 'TRAINING', 'EVENT', 'CAREER', 'INTERNSHIP') NOT NULL,
  `full_name` VARCHAR(160) NOT NULL,
  `organization` VARCHAR(220) NULL,
  `email` VARCHAR(190) NOT NULL,
  `phone` VARCHAR(40) NOT NULL,
  `whatsapp` VARCHAR(40) NULL,
  `country` VARCHAR(100) NULL DEFAULT 'India',
  `interested_service` VARCHAR(180) NULL,
  `training_program` VARCHAR(220) NULL,
  `participants_count` INT UNSIGNED NULL,
  `training_format` ENUM('Online', 'Offline', 'Hybrid', 'Not Applicable') NULL DEFAULT 'Not Applicable',
  `preferred_duration` VARCHAR(100) NULL,
  `preferred_date` VARCHAR(80) NULL,
  `message` TEXT NOT NULL,
  `metadata_json` JSON NULL,
  `source_page` VARCHAR(200) NULL,
  `status` ENUM('NEW', 'IN_PROGRESS', 'CONTACTED', 'RESOLVED', 'ARCHIVED') NOT NULL DEFAULT 'NEW',
  `admin_notes` TEXT NULL,
  `notification_sent` TINYINT(1) NOT NULL DEFAULT 0,
  `resume_original_name` VARCHAR(255) NULL,
  `resume_storage_key` VARCHAR(120) NULL,
  `resume_mime_type` VARCHAR(120) NULL,
  `resume_size_bytes` INT UNSIGNED NULL,
  `idempotency_key` VARCHAR(128) NULL,
  `ip_hash` CHAR(64) NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_enquiries_reference_code` (`reference_code`),
  UNIQUE KEY `uk_enquiries_idempotency_key` (`idempotency_key`),
  KEY `idx_enquiries_type` (`enquiry_type`),
  KEY `idx_enquiries_status` (`status`),
  KEY `idx_enquiries_created_at` (`created_at`),
  KEY `idx_enquiries_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Newsletter Subscribers
CREATE TABLE IF NOT EXISTS `newsletter_subscribers` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `email` VARCHAR(190) NOT NULL,
  `status` ENUM('ACTIVE', 'UNSUBSCRIBED') NOT NULL DEFAULT 'ACTIVE',
  `source` VARCHAR(100) NULL DEFAULT 'footer',
  `ip_hash` CHAR(64) NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_newsletter_email` (`email`),
  KEY `idx_newsletter_status` (`status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Admin Users (Passwords stored strictly as bcrypt hashes >= 12 rounds)
CREATE TABLE IF NOT EXISTS `admin_users` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `full_name` VARCHAR(160) NOT NULL,
  `email` VARCHAR(190) NOT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `role` ENUM('SUPER_ADMIN', 'ADMIN') NOT NULL DEFAULT 'ADMIN',
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `last_login_at` TIMESTAMP NULL DEFAULT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_admin_users_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Admin Sessions (Stores SHA-256 hash of opaque random cookie token)
CREATE TABLE IF NOT EXISTS `admin_sessions` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `admin_user_id` BIGINT UNSIGNED NOT NULL,
  `token_hash` CHAR(64) NOT NULL,
  `ip_hash` CHAR(64) NULL,
  `user_agent` VARCHAR(255) NULL,
  `expires_at` DATETIME NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_admin_sessions_token_hash` (`token_hash`),
  KEY `idx_admin_sessions_user` (`admin_user_id`),
  KEY `idx_admin_sessions_expires` (`expires_at`),
  CONSTRAINT `fk_admin_sessions_user`
    FOREIGN KEY (`admin_user_id`) REFERENCES `admin_users` (`id`)
    ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Security & Admin Audit Logs
CREATE TABLE IF NOT EXISTS `audit_logs` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `admin_user_id` BIGINT UNSIGNED NULL,
  `action` VARCHAR(100) NOT NULL,
  `entity_type` VARCHAR(80) NOT NULL,
  `entity_id` VARCHAR(80) NULL,
  `details_json` JSON NULL,
  `ip_hash` CHAR(64) NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_audit_logs_admin` (`admin_user_id`),
  KEY `idx_audit_logs_created` (`created_at`),
  CONSTRAINT `fk_audit_logs_admin`
    FOREIGN KEY (`admin_user_id`) REFERENCES `admin_users` (`id`)
    ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Migration helper for existing databases created prior to resume uploads:
-- ALTER TABLE `enquiries`
--   ADD COLUMN `resume_original_name` VARCHAR(255) NULL AFTER `notification_sent`,
--   ADD COLUMN `resume_storage_key` VARCHAR(120) NULL AFTER `resume_original_name`,
--   ADD COLUMN `resume_mime_type` VARCHAR(120) NULL AFTER `resume_storage_key`,
--   ADD COLUMN `resume_size_bytes` INT UNSIGNED NULL AFTER `resume_mime_type`;
