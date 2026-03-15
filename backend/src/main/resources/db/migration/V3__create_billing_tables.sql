-- Plans
CREATE TABLE plans (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    slug VARCHAR(100) NOT NULL UNIQUE,
    price DECIMAL(10,2) NOT NULL,
    currency VARCHAR(10) DEFAULT 'BRL',
    billing_interval VARCHAR(20) DEFAULT 'MONTHLY',
    features JSONB DEFAULT '{}',
    limits_config JSONB DEFAULT '{}',
    active BOOLEAN DEFAULT TRUE,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Subscriptions
CREATE TABLE subscriptions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    plan_id UUID NOT NULL REFERENCES plans(id),
    gateway VARCHAR(50) NOT NULL DEFAULT 'STRIPE',
    gateway_subscription_id VARCHAR(255),
    gateway_customer_id VARCHAR(255),
    status VARCHAR(20) DEFAULT 'PENDING',
    current_period_start TIMESTAMP,
    current_period_end TIMESTAMP,
    cancelled_at TIMESTAMP,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Payments
CREATE TABLE payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    subscription_id UUID REFERENCES subscriptions(id),
    company_id UUID NOT NULL REFERENCES companies(id),
    amount DECIMAL(10,2) NOT NULL,
    currency VARCHAR(10) DEFAULT 'BRL',
    gateway VARCHAR(50) NOT NULL,
    gateway_payment_id VARCHAR(255),
    status VARCHAR(20) DEFAULT 'PENDING',
    paid_at TIMESTAMP,
    failure_reason TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Invoices
CREATE TABLE invoices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_id UUID NOT NULL REFERENCES companies(id),
    subscription_id UUID REFERENCES subscriptions(id),
    amount DECIMAL(10,2) NOT NULL,
    currency VARCHAR(10) DEFAULT 'BRL',
    status VARCHAR(20) DEFAULT 'PENDING',
    due_date DATE,
    paid_at TIMESTAMP,
    pdf_url VARCHAR(500),
    invoice_number VARCHAR(50) UNIQUE,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Indexes
CREATE INDEX idx_subscriptions_company ON subscriptions(company_id);
CREATE INDEX idx_subscriptions_status ON subscriptions(status);
CREATE INDEX idx_payments_company ON payments(company_id);
CREATE INDEX idx_payments_status ON payments(status);
CREATE INDEX idx_invoices_company ON invoices(company_id);

-- Seed Plans
INSERT INTO plans (id, name, slug, price, currency, billing_interval, features, limits_config, sort_order) VALUES
    (gen_random_uuid(), 'Starter', 'starter', 39.00, 'BRL', 'MONTHLY',
     '{"crm": true, "scheduling": true, "automation": false, "whatsapp": true}',
     '{"max_users": 3, "max_leads": 500, "max_automations": 0, "max_messages": 1000}', 1),
    (gen_random_uuid(), 'Pro', 'pro', 79.00, 'BRL', 'MONTHLY',
     '{"crm": true, "scheduling": true, "automation": true, "whatsapp": true}',
     '{"max_users": 10, "max_leads": 5000, "max_automations": 10, "max_messages": 5000}', 2),
    (gen_random_uuid(), 'Business', 'business', 149.00, 'BRL', 'MONTHLY',
     '{"crm": true, "scheduling": true, "automation": true, "whatsapp": true, "api_access": true}',
     '{"max_users": 50, "max_leads": -1, "max_automations": -1, "max_messages": -1}', 3);
