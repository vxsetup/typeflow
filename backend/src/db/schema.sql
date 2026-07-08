CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS typing_results (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    wpm INTEGER NOT NULL,
    raw_wpm INTEGER NOT NULL,
    accuracy DECIMAL(5,2) NOT NULL,
    consistency DECIMAL(5,2),
    errors INTEGER DEFAULT 0,
    correct_chars INTEGER NOT NULL,
    total_chars INTEGER NOT NULL,
    time_elapsed DECIMAL(10,2) NOT NULL,
    mode VARCHAR(20) NOT NULL,
    language VARCHAR(5) NOT NULL,
    category VARCHAR(50),
    keyboard_layout VARCHAR(50),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_typing_results_user_id ON typing_results(user_id);
CREATE INDEX idx_typing_results_wpm ON typing_results(wpm DESC);
CREATE INDEX idx_typing_results_created_at ON typing_results(created_at DESC);

CREATE TABLE IF NOT EXISTS keyboard_profiles (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    name VARCHAR(100) NOT NULL,
    layout_type VARCHAR(50) NOT NULL,
    vendor_id INTEGER,
    product_id INTEGER,
    keymap_data JSONB,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS key_press_stats (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    result_id INTEGER REFERENCES typing_results(id),
    key_char VARCHAR(5) NOT NULL,
    press_count INTEGER DEFAULT 0,
    error_count INTEGER DEFAULT 0,
    avg_time_ms DECIMAL(10,2),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_key_press_stats_user_id ON key_press_stats(user_id);
CREATE INDEX idx_key_press_stats_key_char ON key_press_stats(key_char);