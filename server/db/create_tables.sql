-- Create database (run as appropriate)
-- CREATE DATABASE lychee_app CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS coa_records (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  serial VARCHAR(64) NOT NULL UNIQUE,
  artist_name VARCHAR(255),
  artwork_title VARCHAR(255),
  year VARCHAR(32),
  medium VARCHAR(255),
  dimensions VARCHAR(255),
  provenance TEXT,
  issue_date VARCHAR(64),
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
