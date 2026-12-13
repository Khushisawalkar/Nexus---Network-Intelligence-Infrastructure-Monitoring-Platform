-- NEXUS PostgreSQL Schema

CREATE TABLE devices (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    ip_address VARCHAR(255) UNIQUE NOT NULL,
    device_type VARCHAR(50) CHECK (device_type IN ('ROUTER', 'SWITCH', 'SERVER', 'DATABASE')),
    status VARCHAR(50) DEFAULT 'UNKNOWN',
    last_seen TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE monitoring_logs (
    id BIGSERIAL PRIMARY KEY,
    device_id BIGINT NOT NULL REFERENCES devices(id) ON DELETE CASCADE,
    latency_ms DOUBLE PRECISION,
    packet_loss DOUBLE PRECISION,
    status VARCHAR(50),
    checked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_monitoring_logs_device_checked_at
    ON monitoring_logs (device_id, checked_at DESC);

CREATE TABLE device_events (
    id BIGSERIAL PRIMARY KEY,
    device_id BIGINT NOT NULL REFERENCES devices(id) ON DELETE CASCADE,
    event_type VARCHAR(50) CHECK (event_type IN ('OFFLINE', 'ONLINE', 'HIGH_LATENCY', 'PACKET_LOSS')),
    message TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE monitoring_configs (
    id BIGSERIAL PRIMARY KEY,
    device_id BIGINT UNIQUE NOT NULL REFERENCES devices(id) ON DELETE CASCADE,
    interval_seconds INT DEFAULT 10,
    latency_threshold_ms DOUBLE PRECISION DEFAULT 150.0,
    packet_loss_threshold DOUBLE PRECISION DEFAULT 5.0
);
