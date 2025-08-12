ALTER TABLE users ADD CONSTRAINT email_format CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$');
ALTER TABLE connections ADD CONSTRAINT valid_connection_type CHECK (type IN ('SQL', 'NoSQL', 'API', 'LLM'));
ALTER TABLE logs ADD CONSTRAINT valid_log_level CHECK (level IN ('INFO', 'WARN', 'ERROR', 'DEBUG'));