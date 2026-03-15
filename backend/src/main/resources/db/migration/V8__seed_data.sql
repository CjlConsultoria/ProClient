-- Seed Roles
INSERT INTO roles (id, name, description) VALUES
    (gen_random_uuid(), 'OWNER', 'Company owner with full access'),
    (gen_random_uuid(), 'MANAGER', 'Manager with operational access'),
    (gen_random_uuid(), 'USER', 'Regular user with basic access');

-- Seed Permissions
INSERT INTO permissions (id, name, resource, action) VALUES
    (gen_random_uuid(), 'company.manage', 'company', 'manage'),
    (gen_random_uuid(), 'company.view', 'company', 'view'),
    (gen_random_uuid(), 'users.manage', 'users', 'manage'),
    (gen_random_uuid(), 'users.view', 'users', 'view'),
    (gen_random_uuid(), 'billing.manage', 'billing', 'manage'),
    (gen_random_uuid(), 'billing.view', 'billing', 'view'),
    (gen_random_uuid(), 'crm.manage', 'crm', 'manage'),
    (gen_random_uuid(), 'crm.view', 'crm', 'view'),
    (gen_random_uuid(), 'scheduling.manage', 'scheduling', 'manage'),
    (gen_random_uuid(), 'scheduling.view', 'scheduling', 'view'),
    (gen_random_uuid(), 'automation.manage', 'automation', 'manage'),
    (gen_random_uuid(), 'automation.view', 'automation', 'view'),
    (gen_random_uuid(), 'messaging.manage', 'messaging', 'manage'),
    (gen_random_uuid(), 'messaging.view', 'messaging', 'view'),
    (gen_random_uuid(), 'reports.view', 'reports', 'view');

-- Assign permissions to OWNER (all permissions)
INSERT INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id FROM roles r, permissions p WHERE r.name = 'OWNER';

-- Assign permissions to MANAGER (view + manage CRM/scheduling/messaging + view reports)
INSERT INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id FROM roles r, permissions p
WHERE r.name = 'MANAGER' AND p.name IN (
    'company.view', 'users.view', 'billing.view',
    'crm.manage', 'crm.view',
    'scheduling.manage', 'scheduling.view',
    'messaging.manage', 'messaging.view',
    'reports.view'
);

-- Assign permissions to USER (basic view + use)
INSERT INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id FROM roles r, permissions p
WHERE r.name = 'USER' AND p.name IN (
    'crm.view', 'scheduling.view', 'messaging.view'
);
