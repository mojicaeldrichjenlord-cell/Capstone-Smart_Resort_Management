-- REV-02: additive, apply to isolated test database before running new chat routes.
-- No reservation, transaction, payment or existing user data changes.
CREATE TABLE ai_conversations (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  customer_id INT NOT NULL,
  mode ENUM('ai','waiting_staff','staff','closed') NOT NULL DEFAULT 'ai',
  assigned_staff_id INT NULL,
  ai_epoch INT UNSIGNED NOT NULL DEFAULT 1,
  pending_message_id BIGINT UNSIGNED NULL,
  pending_until DATETIME(3) NULL,
  start_request_id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NOT NULL,
  created_at DATETIME(3) NOT NULL,
  updated_at DATETIME(3) NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_ai_conversation_start (customer_id,start_request_id),
  KEY ix_ai_conversation_customer (customer_id, id),
  KEY ix_ai_conversation_mode (mode,id),
  CONSTRAINT fk_ai_conversation_customer FOREIGN KEY (customer_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_ai_conversation_assignee FOREIGN KEY (assigned_staff_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE ai_conversation_messages (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  conversation_id BIGINT UNSIGNED NOT NULL,
  sender_type ENUM('customer','ai','staff','system') NOT NULL,
  sender_user_id INT NULL,
  body TEXT NOT NULL,
  ai_epoch INT UNSIGNED NULL,
  client_request_id CHAR(36) CHARACTER SET ascii COLLATE ascii_bin NULL,
  reply_to_id BIGINT UNSIGNED NULL,
  created_at DATETIME(3) NOT NULL,
  PRIMARY KEY (id),
  UNIQUE KEY uq_ai_conversation_request (conversation_id,client_request_id),
  UNIQUE KEY uq_ai_conversation_response (reply_to_id),
  KEY ix_ai_conversation_messages (conversation_id,id),
  KEY ix_ai_conversation_context (conversation_id,ai_epoch,id),
  CONSTRAINT fk_ai_conversation_message FOREIGN KEY (conversation_id) REFERENCES ai_conversations(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
