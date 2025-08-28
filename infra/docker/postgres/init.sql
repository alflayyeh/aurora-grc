-- AuroraGRC PostgreSQL Initialization Script
-- This script sets up the initial database configuration

-- Create the database if it doesn't exist
SELECT 'CREATE DATABASE aurora_grc'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'aurora_grc')\gexec

-- Connect to the aurora_grc database
\c aurora_grc;

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "pgvector";

-- Create custom functions for audit logging
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create function for soft deletes
CREATE OR REPLACE FUNCTION soft_delete()
RETURNS TRIGGER AS $$
BEGIN
    NEW.deleted_at = CURRENT_TIMESTAMP;
    NEW.is_deleted = true;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create function for audit log insertion
CREATE OR REPLACE FUNCTION insert_audit_log()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO audit_logs (
        tenant_id,
        actor_id,
        entity,
        entity_id,
        action,
        diff,
        metadata,
        created_at
    ) VALUES (
        COALESCE(NEW.tenant_id, OLD.tenant_id),
        current_setting('app.current_user_id', true)::uuid,
        TG_TABLE_NAME,
        COALESCE(NEW.id, OLD.id),
        CASE
            WHEN TG_OP = 'INSERT' THEN 'CREATE'
            WHEN TG_OP = 'UPDATE' THEN 'UPDATE'
            WHEN TG_OP = 'DELETE' THEN 'DELETE'
        END,
        CASE
            WHEN TG_OP = 'INSERT' THEN to_jsonb(NEW)
            WHEN TG_OP = 'UPDATE' THEN jsonb_build_object(
                'old', to_jsonb(OLD),
                'new', to_jsonb(NEW)
            )
            WHEN TG_OP = 'DELETE' THEN to_jsonb(OLD)
        END,
        jsonb_build_object(
            'table', TG_TABLE_NAME,
            'operation', TG_OP,
            'timestamp', CURRENT_TIMESTAMP
        ),
        CURRENT_TIMESTAMP
    );
    RETURN COALESCE(NEW, OLD);
END;
$$ language 'plpgsql';

-- Create function for KRI threshold evaluation
CREATE OR REPLACE FUNCTION evaluate_kri_thresholds()
RETURNS TRIGGER AS $$
BEGIN
    -- Check if KRI is breached
    IF NEW.current IS NOT NULL THEN
        IF NEW.threshold_breach IS NOT NULL AND NEW.current >= NEW.threshold_breach THEN
            NEW.breached = true;
        ELSIF NEW.threshold_warn IS NOT NULL AND NEW.current >= NEW.threshold_warn THEN
            -- Could trigger warning notification here
            NEW.breached = false;
        ELSE
            NEW.breached = false;
        END IF;
    END IF;
    
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create function for risk score calculation
CREATE OR REPLACE FUNCTION calculate_risk_score(
    likelihood INTEGER,
    impact INTEGER,
    velocity INTEGER DEFAULT NULL
)
RETURNS INTEGER AS $$
DECLARE
    base_score INTEGER;
    velocity_multiplier NUMERIC;
BEGIN
    -- Base score is likelihood * impact
    base_score := likelihood * impact;
    
    -- Apply velocity multiplier if provided
    IF velocity IS NOT NULL THEN
        velocity_multiplier := 1 + (velocity::NUMERIC / 10);
        base_score := (base_score * velocity_multiplier)::INTEGER;
    END IF;
    
    -- Ensure score is within 1-25 range
    RETURN GREATEST(1, LEAST(25, base_score));
END;
$$ language 'plpgsql';

-- Create function for compliance score calculation
CREATE OR REPLACE FUNCTION calculate_compliance_score(
    total_obligations INTEGER,
    compliant_obligations INTEGER,
    partially_compliant INTEGER DEFAULT 0
)
RETURNS NUMERIC AS $$
BEGIN
    IF total_obligations = 0 THEN
        RETURN 100.0;
    END IF;
    
    -- Full compliance gets 100%, partial gets 50%
    RETURN (
        (compliant_obligations * 100.0 + partially_compliant * 50.0) / 
        total_obligations
    );
END;
$$ language 'plpgsql';

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_risks_tenant_id ON risks(tenant_id);
CREATE INDEX IF NOT EXISTS idx_risks_business_unit_id ON risks(business_unit_id);
CREATE INDEX IF NOT EXISTS idx_risks_owner_id ON risks(owner_id);
CREATE INDEX IF NOT EXISTS idx_risks_status ON risks(status);
CREATE INDEX IF NOT EXISTS idx_risks_category ON risks(category);

CREATE INDEX IF NOT EXISTS idx_controls_tenant_id ON controls(tenant_id);
CREATE INDEX IF NOT EXISTS idx_controls_business_unit_id ON controls(business_unit_id);
CREATE INDEX IF NOT EXISTS idx_controls_owner_id ON controls(owner_id);

CREATE INDEX IF NOT EXISTS idx_incidents_tenant_id ON incidents(tenant_id);
CREATE INDEX IF NOT EXISTS idx_incidents_business_unit_id ON incidents(business_unit_id);
CREATE INDEX IF NOT EXISTS idx_incidents_severity ON incidents(severity);
CREATE INDEX IF NOT EXISTS idx_incidents_state ON incidents(state);

CREATE INDEX IF NOT EXISTS idx_audits_tenant_id ON audits(tenant_id);
CREATE INDEX IF NOT EXISTS idx_audits_status ON audits(status);
CREATE INDEX IF NOT EXISTS idx_audits_owner_id ON audits(owner_id);

CREATE INDEX IF NOT EXISTS idx_users_tenant_id ON users(tenant_id);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);

CREATE INDEX IF NOT EXISTS idx_audit_logs_tenant_id ON audit_logs(tenant_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_entity ON audit_logs(entity);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created_at ON audit_logs(created_at);

-- Create full-text search indexes
CREATE INDEX IF NOT EXISTS idx_risks_search ON risks USING gin(
    to_tsvector('english', title || ' ' || COALESCE(description, ''))
);

CREATE INDEX IF NOT EXISTS idx_controls_search ON controls USING gin(
    to_tsvector('english', name || ' ' || COALESCE(description, ''))
);

CREATE INDEX IF NOT EXISTS idx_incidents_search ON incidents USING gin(
    to_tsvector('english', title || ' ' || COALESCE(description, ''))
);

-- Create composite indexes for common query patterns
CREATE INDEX IF NOT EXISTS idx_risks_tenant_status ON risks(tenant_id, status);
CREATE INDEX IF NOT EXISTS idx_risks_tenant_category ON risks(tenant_id, category);
CREATE INDEX IF NOT EXISTS idx_incidents_tenant_severity ON incidents(tenant_id, severity);
CREATE INDEX IF NOT EXISTS idx_incidents_tenant_state ON incidents(tenant_id, state);

-- Grant permissions to the aurora_user
GRANT ALL PRIVILEGES ON DATABASE aurora_grc TO aurora_user;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO aurora_user;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO aurora_user;
GRANT ALL PRIVILEGES ON ALL FUNCTIONS IN SCHEMA public TO aurora_user;

-- Set default privileges for future objects
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO aurora_user;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON SEQUENCES TO aurora_user;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON FUNCTIONS TO aurora_user;

-- Create a view for risk summary statistics
CREATE OR REPLACE VIEW risk_summary AS
SELECT 
    tenant_id,
    business_unit_id,
    COUNT(*) as total_risks,
    COUNT(CASE WHEN status = 'OPEN' THEN 1 END) as open_risks,
    COUNT(CASE WHEN status = 'MITIGATING' THEN 1 END) as mitigating_risks,
    COUNT(CASE WHEN status = 'ACCEPTED' THEN 1 END) as accepted_risks,
    AVG(calculate_risk_score(inherent_likelihood, inherent_impact, velocity)) as avg_inherent_score,
    AVG(calculate_risk_score(residual_likelihood, residual_impact, velocity)) as avg_residual_score
FROM risks
GROUP BY tenant_id, business_unit_id;

-- Create a view for compliance overview
CREATE OR REPLACE VIEW compliance_overview AS
SELECT 
    o.tenant_id,
    o.framework,
    COUNT(*) as total_obligations,
    COUNT(CASE WHEN o.applicable THEN 1 END) as applicable_obligations,
    COUNT(CASE WHEN cm.control_id IS NOT NULL THEN 1 END) as mapped_obligations,
    calculate_compliance_score(
        COUNT(CASE WHEN o.applicable THEN 1 END),
        COUNT(CASE WHEN cm.control_id IS NOT NULL AND cm.effectiveness >= 0.8 THEN 1 END),
        COUNT(CASE WHEN cm.control_id IS NOT NULL AND cm.effectiveness < 0.8 THEN 1 END)
    ) as compliance_score
FROM obligations o
LEFT JOIN control_mappings cm ON o.id = cm.obligation_id
GROUP BY o.tenant_id, o.framework;

-- Grant access to views
GRANT SELECT ON risk_summary TO aurora_user;
GRANT SELECT ON compliance_overview TO aurora_user;

-- Log successful initialization
DO $$
BEGIN
    RAISE NOTICE 'AuroraGRC database initialized successfully';
    RAISE NOTICE 'Database: %', current_database();
    RAISE NOTICE 'User: %', current_user;
    RAISE NOTICE 'Timestamp: %', CURRENT_TIMESTAMP;
END $$;
