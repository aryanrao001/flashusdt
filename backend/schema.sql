CREATE TABLE users (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    -- BASIC INFO
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,

    -- ROLE & STATUS
    role ENUM('user', 'admin') DEFAULT 'user',
    status ENUM('active', 'blocked', 'deleted') DEFAULT 'active',

    -- SECURITY
    last_login_at DATETIME NULL,
    failed_login_attempts INT DEFAULT 0,
    is_2fa_enabled BOOLEAN DEFAULT FALSE,

    -- METADATA
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    -- INDEXES
    INDEX idx_email (email),
    INDEX idx_username (username),
    INDEX idx_role (role)
);
