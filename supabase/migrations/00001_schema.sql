-- Cameron's Plumbing — AI Receptionist Schema
-- Tables: customers, bookings, call_logs
-- SMS tracking: sms_status, sms_sent_at

-- 1. CUSTOMERS
CREATE TABLE IF NOT EXISTS customers (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name        TEXT NOT NULL DEFAULT '',
    phone       TEXT NOT NULL UNIQUE,
    email       TEXT DEFAULT '',
    notes       TEXT DEFAULT '',
    created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. BOOKINGS
CREATE TABLE IF NOT EXISTS bookings (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    customer_id     UUID NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
    scheduled_at    TIMESTAMPTZ NOT NULL,
    status          TEXT NOT NULL DEFAULT 'confirmed'
                        CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
    service_type    TEXT DEFAULT '',
    notes           TEXT DEFAULT '',
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. CALL_LOGS (with SMS tracking columns)
CREATE TABLE IF NOT EXISTS call_logs (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    caller_number   TEXT NOT NULL,
    transcript      TEXT DEFAULT '',
    summary         TEXT DEFAULT '',
    sentiment       TEXT DEFAULT '',
    duration        INT DEFAULT 0,
    customer_id     UUID REFERENCES customers(id) ON DELETE SET NULL,
    -- SMS tracking
    sms_status      TEXT NOT NULL DEFAULT 'pending'
                        CHECK (sms_status IN ('pending', 'sent', 'failed', 'skipped')),
    sms_sent_at     TIMESTAMPTZ,
    sms_body        TEXT DEFAULT '',
    created_at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_call_logs_caller_number ON call_logs(caller_number);
CREATE INDEX IF NOT EXISTS idx_call_logs_created_at    ON call_logs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_call_logs_sms_status    ON call_logs(sms_status);
CREATE INDEX IF NOT EXISTS idx_bookings_scheduled_at   ON bookings(scheduled_at DESC);
CREATE INDEX IF NOT EXISTS idx_bookings_customer_id    ON bookings(customer_id);
CREATE INDEX IF NOT EXISTS idx_customers_phone         ON customers(phone);

-- Enable Row Level Security (safe by default)
ALTER TABLE customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings  ENABLE ROW LEVEL SECURITY;
ALTER TABLE call_logs ENABLE ROW LEVEL SECURITY;

-- Public read/write policies (for service-role usage; tighten for production)
CREATE POLICY "Allow all on customers" ON customers FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on bookings"  ON bookings  FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on call_logs" ON call_logs FOR ALL USING (true) WITH CHECK (true);
