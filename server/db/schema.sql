-- server/db/schema.sql
CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(50) PRIMARY KEY,
    role VARCHAR(20) NOT NULL,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL
);

CREATE TABLE IF NOT EXISTS consultations (
    id VARCHAR(50) PRIMARY KEY,
    astrologer_id VARCHAR(50) REFERENCES users(id),
    client_id VARCHAR(50) REFERENCES users(id),
    date TIMESTAMP NOT NULL,
    duration VARCHAR(20) NOT NULL,
    status VARCHAR(20) NOT NULL
);

CREATE TABLE IF NOT EXISTS recordings (
    id VARCHAR(50) PRIMARY KEY,
    consultation_id VARCHAR(50) REFERENCES consultations(id),
    file_url TEXT NOT NULL,
    duration VARCHAR(20),
    size_bytes INT
);

-- Clear existing data for re-seeding
DELETE FROM recordings;
DELETE FROM consultations;
DELETE FROM users;

-- Seed Users
INSERT INTO users (id, role, name, email) VALUES
('astro-1', 'astrologer', 'Pt. Ramesh Tiwari', 'ramesh@example.com'),
('client-1', 'client', 'Rahul Sharma', 'rahul@example.com'),
('client-2', 'client', 'Priya Patel', 'priya@example.com');

-- Seed Consultations
INSERT INTO consultations (id, astrologer_id, client_id, date, duration, status) VALUES
('session-1', 'astro-1', 'client-1', '2024-03-24 10:00:00', '45 min', 'completed'),
('session-2', 'astro-1', 'client-2', '2024-03-24 11:00:00', '30 min', 'processing'),
('session-3', 'astro-1', 'client-1', '2024-03-25 09:00:00', '60 min', 'ready');

-- Seed Recordings (matches Client Dashboard mock data)
INSERT INTO recordings (id, consultation_id, file_url, duration, size_bytes) VALUES
('rec-1', 'session-1', 'https://example.com/audio1.mp3', '45 mins', 15000000),
('rec-2', 'session-3', 'https://example.com/audio2.mp3', '60 mins', 25000000);
