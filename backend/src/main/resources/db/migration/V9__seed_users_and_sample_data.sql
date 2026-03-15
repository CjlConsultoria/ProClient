-- ============================================================
-- SEED: Usuários de teste com todos os perfis
-- Senha de todos: <role>123 (ex: admin123, owner123, etc.)
-- ============================================================

-- 1) ADMIN global (super admin da plataforma)
INSERT INTO users (id, email, password_hash, name, phone, email_verified, status, global_role) VALUES
    ('a0000000-0000-0000-0000-000000000001', 'admin@saas.com',
     '$2b$10$mcRjcjL9jigIiYmNK5JFLe001VXgMTipsOLcNseInV9JYpVHvBalm',
     'Admin Master', '11999990000', true, 'ACTIVE', 'ADMIN');

-- 2) OWNER (dono da empresa "Barbearia do João")
INSERT INTO users (id, email, password_hash, name, phone, email_verified, status, global_role) VALUES
    ('b0000000-0000-0000-0000-000000000001', 'owner@barbearia.com',
     '$2b$10$bFnUtRP3uAk.s9t5QS1zW.5YJSkOUl7m86bIIESlOAJGd4uueMCXm',
     'João Silva', '11999991111', true, 'ACTIVE', 'USER');

-- 3) MANAGER
INSERT INTO users (id, email, password_hash, name, phone, email_verified, status, global_role) VALUES
    ('c0000000-0000-0000-0000-000000000001', 'manager@barbearia.com',
     '$2b$10$h2Z4IMpxQgcUyp6FV4zPFeg9pHzNSXcaT6FH5ok3L75MI0dUHrzAq',
     'Maria Santos', '11999992222', true, 'ACTIVE', 'USER');

-- 4) USER
INSERT INTO users (id, email, password_hash, name, phone, email_verified, status, global_role) VALUES
    ('d0000000-0000-0000-0000-000000000001', 'user@barbearia.com',
     '$2b$10$mTHcErH059uVQxAA5Nk7F.pMcYEpMWlZkkabgEelyRZadQn7Hu2Uq',
     'Carlos Barbeiro', '11999993333', true, 'ACTIVE', 'USER');

-- 5) OWNER da segunda empresa "Clínica Estética Bella"
INSERT INTO users (id, email, password_hash, name, phone, email_verified, status, global_role) VALUES
    ('b0000000-0000-0000-0000-000000000002', 'owner@clinicabella.com',
     '$2b$10$bFnUtRP3uAk.s9t5QS1zW.5YJSkOUl7m86bIIESlOAJGd4uueMCXm',
     'Ana Bella', '11999994444', true, 'ACTIVE', 'USER');

-- ============================================================
-- EMPRESAS
-- ============================================================

INSERT INTO companies (id, name, slug, phone, status, settings) VALUES
    ('e0000000-0000-0000-0000-000000000001', 'Barbearia do João', 'barbearia-do-joao',
     '1133331111', 'ACTIVE',
     '{"timezone": "America/Sao_Paulo", "currency": "BRL"}'),
    ('e0000000-0000-0000-0000-000000000002', 'Clínica Estética Bella', 'clinica-estetica-bella',
     '1133332222', 'ACTIVE',
     '{"timezone": "America/Sao_Paulo", "currency": "BRL"}');

-- ============================================================
-- VINCULAR USUÁRIOS ÀS EMPRESAS (company_users)
-- ============================================================

-- João é OWNER da Barbearia
INSERT INTO company_users (id, company_id, user_id, role_id, status, joined_at) VALUES
    (gen_random_uuid(),
     'e0000000-0000-0000-0000-000000000001',
     'b0000000-0000-0000-0000-000000000001',
     (SELECT id FROM roles WHERE name = 'OWNER'),
     'ACTIVE', NOW());

-- Maria é MANAGER da Barbearia
INSERT INTO company_users (id, company_id, user_id, role_id, status, joined_at) VALUES
    (gen_random_uuid(),
     'e0000000-0000-0000-0000-000000000001',
     'c0000000-0000-0000-0000-000000000001',
     (SELECT id FROM roles WHERE name = 'MANAGER'),
     'ACTIVE', NOW());

-- Carlos é USER da Barbearia
INSERT INTO company_users (id, company_id, user_id, role_id, status, joined_at) VALUES
    (gen_random_uuid(),
     'e0000000-0000-0000-0000-000000000001',
     'd0000000-0000-0000-0000-000000000001',
     (SELECT id FROM roles WHERE name = 'USER'),
     'ACTIVE', NOW());

-- Ana é OWNER da Clínica Bella
INSERT INTO company_users (id, company_id, user_id, role_id, status, joined_at) VALUES
    (gen_random_uuid(),
     'e0000000-0000-0000-0000-000000000002',
     'b0000000-0000-0000-0000-000000000002',
     (SELECT id FROM roles WHERE name = 'OWNER'),
     'ACTIVE', NOW());

-- ============================================================
-- ASSINATURAS (Subscriptions)
-- ============================================================

-- Barbearia no plano Pro
INSERT INTO subscriptions (id, company_id, plan_id, gateway, status, current_period_start, current_period_end) VALUES
    (gen_random_uuid(),
     'e0000000-0000-0000-0000-000000000001',
     (SELECT id FROM plans WHERE slug = 'pro'),
     'STRIPE', 'ACTIVE', NOW(), NOW() + INTERVAL '30 days');

-- Clínica Bella no plano Starter
INSERT INTO subscriptions (id, company_id, plan_id, gateway, status, current_period_start, current_period_end) VALUES
    (gen_random_uuid(),
     'e0000000-0000-0000-0000-000000000002',
     (SELECT id FROM plans WHERE slug = 'starter'),
     'MERCADOPAGO', 'ACTIVE', NOW(), NOW() + INTERVAL '30 days');

-- ============================================================
-- PIPELINE CRM - Barbearia
-- ============================================================

INSERT INTO pipelines (id, tenant_id, name, is_default) VALUES
    ('f0000000-0000-0000-0000-000000000001', 'e0000000-0000-0000-0000-000000000001', 'Pipeline Principal', true);

INSERT INTO pipeline_stages (id, pipeline_id, name, sort_order, color) VALUES
    ('f1000000-0000-0000-0000-000000000001', 'f0000000-0000-0000-0000-000000000001', 'Novo Lead', 1, '#3B82F6'),
    ('f1000000-0000-0000-0000-000000000002', 'f0000000-0000-0000-0000-000000000001', 'Contato Feito', 2, '#F59E0B'),
    ('f1000000-0000-0000-0000-000000000003', 'f0000000-0000-0000-0000-000000000001', 'Agendamento', 3, '#8B5CF6'),
    ('f1000000-0000-0000-0000-000000000004', 'f0000000-0000-0000-0000-000000000001', 'Fechado', 4, '#10B981'),
    ('f1000000-0000-0000-0000-000000000005', 'f0000000-0000-0000-0000-000000000001', 'Perdido', 5, '#EF4444');

-- ============================================================
-- LEADS - Barbearia (10 leads variados)
-- ============================================================

INSERT INTO leads (id, tenant_id, name, email, phone, source, score, status, pipeline_stage_id, assigned_to, notes) VALUES
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001',
     'Pedro Oliveira', 'pedro@email.com', '11988881111', 'INSTAGRAM', 80, 'NEW',
     'f1000000-0000-0000-0000-000000000001', 'd0000000-0000-0000-0000-000000000001',
     'Interessado em corte degradê'),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001',
     'Lucas Ferreira', 'lucas@email.com', '11988882222', 'WHATSAPP', 60, 'CONTACTED',
     'f1000000-0000-0000-0000-000000000002', 'd0000000-0000-0000-0000-000000000001',
     'Perguntou sobre pacote mensal'),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001',
     'Marcos Costa', 'marcos@email.com', '11988883333', 'GOOGLE', 90, 'QUALIFIED',
     'f1000000-0000-0000-0000-000000000003', 'c0000000-0000-0000-0000-000000000001',
     'Quer agendar para sábado'),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001',
     'Rafael Almeida', 'rafael@email.com', '11988884444', 'REFERRAL', 95, 'CONVERTED',
     'f1000000-0000-0000-0000-000000000004', 'c0000000-0000-0000-0000-000000000001',
     'Indicado pelo Pedro, já agendou'),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001',
     'Thiago Souza', 'thiago@email.com', '11988885555', 'WEBSITE', 30, 'LOST',
     'f1000000-0000-0000-0000-000000000005', null,
     'Achou caro, foi para concorrente'),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001',
     'Bruno Lima', 'bruno@email.com', '11988886666', 'INSTAGRAM', 70, 'NEW',
     'f1000000-0000-0000-0000-000000000001', null,
     'Curtiu post no Instagram'),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001',
     'Diego Martins', 'diego@email.com', '11988887777', 'WHATSAPP', 50, 'CONTACTED',
     'f1000000-0000-0000-0000-000000000002', 'd0000000-0000-0000-0000-000000000001',
     'Mandou mensagem pedindo preço'),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001',
     'André Santos', 'andre@email.com', '11988888888', 'GOOGLE', 85, 'QUALIFIED',
     'f1000000-0000-0000-0000-000000000003', 'c0000000-0000-0000-0000-000000000001',
     'Quer barba e corte, agendando'),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001',
     'Felipe Rocha', 'felipe@email.com', '11988889999', 'REFERRAL', 40, 'NEW',
     'f1000000-0000-0000-0000-000000000001', null,
     'Amigo do Bruno indicou'),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001',
     'Gabriel Pereira', 'gabriel@email.com', '11988880000', 'WEBSITE', 65, 'CONTACTED',
     'f1000000-0000-0000-0000-000000000002', 'd0000000-0000-0000-0000-000000000001',
     'Preencheu formulário do site');

-- ============================================================
-- CLIENTES - Barbearia (5 clientes convertidos)
-- ============================================================

INSERT INTO customers (id, tenant_id, name, email, phone, notes) VALUES
    ('cc000000-0000-0000-0000-000000000001', 'e0000000-0000-0000-0000-000000000001',
     'Rafael Almeida', 'rafael@email.com', '11988884444', 'Cliente fiel, vem toda semana'),
    ('cc000000-0000-0000-0000-000000000002', 'e0000000-0000-0000-0000-000000000001',
     'Fernando Gomes', 'fernando@email.com', '11977771111', 'Prefere horário às 10h'),
    ('cc000000-0000-0000-0000-000000000003', 'e0000000-0000-0000-0000-000000000001',
     'Ricardo Nunes', 'ricardo@email.com', '11977772222', 'Barba completa + corte'),
    ('cc000000-0000-0000-0000-000000000004', 'e0000000-0000-0000-0000-000000000001',
     'Gustavo Mendes', 'gustavo@email.com', '11977773333', 'Só corta com Carlos'),
    ('cc000000-0000-0000-0000-000000000005', 'e0000000-0000-0000-0000-000000000001',
     'Henrique Lopes', 'henrique@email.com', '11977774444', 'Cliente novo, primeira vez');

-- ============================================================
-- DEALS - Barbearia
-- ============================================================

INSERT INTO deals (id, tenant_id, lead_id, pipeline_stage_id, title, value, status) VALUES
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001',
     (SELECT id FROM leads WHERE email = 'marcos@email.com' AND tenant_id = 'e0000000-0000-0000-0000-000000000001'),
     'f1000000-0000-0000-0000-000000000003',
     'Pacote Mensal - Marcos', 200.00, 'OPEN'),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001',
     (SELECT id FROM leads WHERE email = 'rafael@email.com' AND tenant_id = 'e0000000-0000-0000-0000-000000000001'),
     'f1000000-0000-0000-0000-000000000004',
     'Assinatura VIP - Rafael', 350.00, 'WON'),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001',
     (SELECT id FROM leads WHERE email = 'andre@email.com' AND tenant_id = 'e0000000-0000-0000-0000-000000000001'),
     'f1000000-0000-0000-0000-000000000003',
     'Combo Barba+Corte - André', 120.00, 'OPEN'),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001',
     (SELECT id FROM leads WHERE email = 'thiago@email.com' AND tenant_id = 'e0000000-0000-0000-0000-000000000001'),
     'f1000000-0000-0000-0000-000000000005',
     'Corte Simples - Thiago', 50.00, 'LOST');

-- ============================================================
-- SERVIÇOS - Barbearia
-- ============================================================

INSERT INTO services (id, tenant_id, name, description, duration_minutes, price, active) VALUES
    ('50000000-0000-0000-0000-000000000001', 'e0000000-0000-0000-0000-000000000001',
     'Corte Masculino', 'Corte com máquina e tesoura', 30, 45.00, true),
    ('50000000-0000-0000-0000-000000000002', 'e0000000-0000-0000-0000-000000000001',
     'Barba Completa', 'Barba com navalha e toalha quente', 20, 30.00, true),
    ('50000000-0000-0000-0000-000000000003', 'e0000000-0000-0000-0000-000000000001',
     'Combo Corte + Barba', 'Corte completo com barba', 45, 65.00, true),
    ('50000000-0000-0000-0000-000000000004', 'e0000000-0000-0000-0000-000000000001',
     'Degradê', 'Corte degradê (fade) personalizado', 40, 55.00, true),
    ('50000000-0000-0000-0000-000000000005', 'e0000000-0000-0000-0000-000000000001',
     'Hidratação Capilar', 'Tratamento capilar com hidratação profunda', 30, 40.00, true);

-- ============================================================
-- DISPONIBILIDADES - Carlos (barbeiro) Seg a Sáb
-- ============================================================

INSERT INTO availabilities (id, tenant_id, user_id, day_of_week, start_time, end_time) VALUES
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001', 'd0000000-0000-0000-0000-000000000001', 1, '09:00', '18:00'),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001', 'd0000000-0000-0000-0000-000000000001', 2, '09:00', '18:00'),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001', 'd0000000-0000-0000-0000-000000000001', 3, '09:00', '18:00'),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001', 'd0000000-0000-0000-0000-000000000001', 4, '09:00', '18:00'),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001', 'd0000000-0000-0000-0000-000000000001', 5, '09:00', '18:00'),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001', 'd0000000-0000-0000-0000-000000000001', 6, '09:00', '14:00');

-- ============================================================
-- AGENDAMENTOS - Barbearia (próximos dias)
-- ============================================================

INSERT INTO appointments (id, tenant_id, customer_id, service_id, user_id, start_at, end_at, status, notes) VALUES
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001',
     'cc000000-0000-0000-0000-000000000001',
     '50000000-0000-0000-0000-000000000003',
     'd0000000-0000-0000-0000-000000000001',
     NOW() + INTERVAL '1 day' + INTERVAL '10 hours',
     NOW() + INTERVAL '1 day' + INTERVAL '10 hours 45 minutes',
     'SCHEDULED', 'Combo corte + barba semanal'),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001',
     'cc000000-0000-0000-0000-000000000002',
     '50000000-0000-0000-0000-000000000001',
     'd0000000-0000-0000-0000-000000000001',
     NOW() + INTERVAL '1 day' + INTERVAL '11 hours',
     NOW() + INTERVAL '1 day' + INTERVAL '11 hours 30 minutes',
     'SCHEDULED', 'Corte de rotina'),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001',
     'cc000000-0000-0000-0000-000000000003',
     '50000000-0000-0000-0000-000000000002',
     'd0000000-0000-0000-0000-000000000001',
     NOW() + INTERVAL '2 days' + INTERVAL '9 hours',
     NOW() + INTERVAL '2 days' + INTERVAL '9 hours 20 minutes',
     'SCHEDULED', 'Barba com navalha'),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001',
     'cc000000-0000-0000-0000-000000000004',
     '50000000-0000-0000-0000-000000000004',
     'd0000000-0000-0000-0000-000000000001',
     NOW() + INTERVAL '2 days' + INTERVAL '14 hours',
     NOW() + INTERVAL '2 days' + INTERVAL '14 hours 40 minutes',
     'SCHEDULED', 'Degradê personalizado'),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001',
     'cc000000-0000-0000-0000-000000000005',
     '50000000-0000-0000-0000-000000000001',
     'd0000000-0000-0000-0000-000000000001',
     NOW() + INTERVAL '3 days' + INTERVAL '15 hours',
     NOW() + INTERVAL '3 days' + INTERVAL '15 hours 30 minutes',
     'SCHEDULED', 'Primeiro atendimento'),
    -- Agendamentos passados (concluídos)
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001',
     'cc000000-0000-0000-0000-000000000001',
     '50000000-0000-0000-0000-000000000003',
     'd0000000-0000-0000-0000-000000000001',
     NOW() - INTERVAL '7 days' + INTERVAL '10 hours',
     NOW() - INTERVAL '7 days' + INTERVAL '10 hours 45 minutes',
     'COMPLETED', 'Combo semanal anterior'),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001',
     'cc000000-0000-0000-0000-000000000004',
     '50000000-0000-0000-0000-000000000004',
     'd0000000-0000-0000-0000-000000000001',
     NOW() - INTERVAL '3 days' + INTERVAL '14 hours',
     NOW() - INTERVAL '3 days' + INTERVAL '14 hours 40 minutes',
     'COMPLETED', 'Degradê anterior'),
    -- Um cancelado
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001',
     'cc000000-0000-0000-0000-000000000002',
     '50000000-0000-0000-0000-000000000001',
     'd0000000-0000-0000-0000-000000000001',
     NOW() - INTERVAL '1 day' + INTERVAL '11 hours',
     NOW() - INTERVAL '1 day' + INTERVAL '11 hours 30 minutes',
     'CANCELLED', 'Cliente cancelou por doença');

-- ============================================================
-- AUTOMAÇÕES - Barbearia
-- ============================================================

-- Automação 1: Enviar WhatsApp quando novo lead chega
INSERT INTO automations (id, tenant_id, name, description, active, created_by) VALUES
    ('aa000000-0000-0000-0000-000000000001', 'e0000000-0000-0000-0000-000000000001',
     'Boas-vindas WhatsApp', 'Envia mensagem de boas-vindas quando um novo lead é criado',
     true, 'b0000000-0000-0000-0000-000000000001');

INSERT INTO automation_triggers (id, automation_id, event_type, config) VALUES
    (gen_random_uuid(), 'aa000000-0000-0000-0000-000000000001', 'lead.created', '{}');

INSERT INTO automation_actions (id, automation_id, action_type, config, sort_order) VALUES
    (gen_random_uuid(), 'aa000000-0000-0000-0000-000000000001', 'send_whatsapp',
     '{"to": "{{leadPhone}}", "message": "Olá {{leadName}}! 👋 Bem-vindo à Barbearia do João! Quer agendar seu primeiro corte? Responda SIM e escolhemos o melhor horário para você!"}',
     1);

-- Automação 2: Email de confirmação de agendamento
INSERT INTO automations (id, tenant_id, name, description, active, created_by) VALUES
    ('aa000000-0000-0000-0000-000000000002', 'e0000000-0000-0000-0000-000000000001',
     'Confirmação de Agendamento', 'Envia email de confirmação quando agendamento é criado',
     true, 'b0000000-0000-0000-0000-000000000001');

INSERT INTO automation_triggers (id, automation_id, event_type, config) VALUES
    (gen_random_uuid(), 'aa000000-0000-0000-0000-000000000002', 'appointment.created', '{}');

INSERT INTO automation_actions (id, automation_id, action_type, config, sort_order) VALUES
    (gen_random_uuid(), 'aa000000-0000-0000-0000-000000000002', 'send_email',
     '{"to": "{{customerEmail}}", "subject": "Agendamento Confirmado - Barbearia do João", "body": "Seu agendamento foi confirmado para {{startAt}}. Até lá!"}',
     1);

-- Automação 3: Notificar lead quente (score > 80)
INSERT INTO automations (id, tenant_id, name, description, active, created_by) VALUES
    ('aa000000-0000-0000-0000-000000000003', 'e0000000-0000-0000-0000-000000000001',
     'Alerta Lead Quente', 'Envia WhatsApp para o gerente quando lead tem score alto',
     true, 'b0000000-0000-0000-0000-000000000001');

INSERT INTO automation_triggers (id, automation_id, event_type, config) VALUES
    (gen_random_uuid(), 'aa000000-0000-0000-0000-000000000003', 'lead.created', '{}');

INSERT INTO automation_conditions (id, automation_id, field, operator, value) VALUES
    (gen_random_uuid(), 'aa000000-0000-0000-0000-000000000003', 'leadScore', 'greater_than', '80');

INSERT INTO automation_actions (id, automation_id, action_type, config, sort_order) VALUES
    (gen_random_uuid(), 'aa000000-0000-0000-0000-000000000003', 'send_whatsapp',
     '{"to": "11999992222", "message": "🔥 Lead quente! {{leadName}} (score: {{leadScore}}) acabou de chegar. Entre em contato ASAP!"}',
     1);

-- ============================================================
-- TEMPLATES DE MENSAGEM - Barbearia
-- ============================================================

INSERT INTO message_templates (id, tenant_id, name, channel, content, variables) VALUES
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001',
     'Boas-vindas', 'WHATSAPP',
     'Olá {{nome}}! Bem-vindo à Barbearia do João! 💈 Agende seu horário pelo nosso app ou responda esta mensagem.',
     '["nome"]'),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001',
     'Confirmação Agendamento', 'WHATSAPP',
     'Seu agendamento está confirmado! 📅 {{servico}} em {{data}} às {{hora}}. Esperamos você!',
     '["servico", "data", "hora"]'),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001',
     'Lembrete 24h', 'WHATSAPP',
     'Lembrete: amanhã você tem {{servico}} na Barbearia do João às {{hora}}. Confirma presença? Responda SIM ✅ ou NÃO ❌',
     '["servico", "hora"]'),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001',
     'Promoção', 'WHATSAPP',
     '🔥 Promoção especial! {{descricao}}. Válido até {{validade}}. Agende já: {{link}}',
     '["descricao", "validade", "link"]'),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001',
     'Confirmação por Email', 'EMAIL',
     'Olá {{nome}}, seu agendamento para {{servico}} no dia {{data}} às {{hora}} foi confirmado. Caso precise remarcar, entre em contato conosco.',
     '["nome", "servico", "data", "hora"]');

-- ============================================================
-- MENSAGENS ENVIADAS (histórico)
-- ============================================================

INSERT INTO messages (id, tenant_id, channel, recipient, content, status, sent_at, delivered_at, read_at) VALUES
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001', 'WHATSAPP', '11988884444',
     'Olá Rafael! Bem-vindo à Barbearia do João! Agende seu horário pelo nosso app.',
     'READ', NOW() - INTERVAL '14 days', NOW() - INTERVAL '14 days', NOW() - INTERVAL '14 days' + INTERVAL '5 minutes'),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001', 'WHATSAPP', '11977771111',
     'Seu agendamento está confirmado! Corte Masculino em amanhã às 10:00. Esperamos você!',
     'DELIVERED', NOW() - INTERVAL '8 days', NOW() - INTERVAL '8 days', null),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001', 'WHATSAPP', '11977772222',
     'Lembrete: amanhã você tem Barba Completa na Barbearia às 09:00. Confirma presença?',
     'DELIVERED', NOW() - INTERVAL '3 days', NOW() - INTERVAL '3 days', null),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001', 'EMAIL', 'rafael@email.com',
     'Olá Rafael, seu agendamento para Combo Corte + Barba foi confirmado.',
     'SENT', NOW() - INTERVAL '7 days', null, null),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001', 'WHATSAPP', '11988881111',
     'Olá Pedro! Bem-vindo à Barbearia do João! Quer agendar seu primeiro corte?',
     'SENT', NOW() - INTERVAL '2 days', null, null),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001', 'WHATSAPP', '11988882222',
     'Oi Lucas! Temos pacotes mensais com desconto. Quer saber mais?',
     'FAILED', NOW() - INTERVAL '1 day', null, null);

-- ============================================================
-- NOTIFICAÇÕES IN-APP
-- ============================================================

INSERT INTO notifications (id, tenant_id, user_id, type, title, content, read) VALUES
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001',
     'NEW_LEAD', 'Novo Lead', 'Pedro Oliveira se cadastrou via Instagram', false),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001',
     'NEW_LEAD', 'Novo Lead', 'Bruno Lima se cadastrou via Instagram', false),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001',
     'APPOINTMENT', 'Agendamento Confirmado', 'Rafael Almeida agendou Combo Corte + Barba para amanhã', true),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001', 'c0000000-0000-0000-0000-000000000001',
     'HOT_LEAD', 'Lead Quente!', 'Marcos Costa tem score 90 - entre em contato!', false),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001', 'd0000000-0000-0000-0000-000000000001',
     'APPOINTMENT', 'Novo Agendamento', 'Você tem um novo agendamento amanhã às 10:00', false),
    (gen_random_uuid(), 'e0000000-0000-0000-0000-000000000001', 'd0000000-0000-0000-0000-000000000001',
     'CANCELLATION', 'Agendamento Cancelado', 'Fernando Gomes cancelou o agendamento de ontem', true);

-- ============================================================
-- PIPELINE CRM - Clínica Bella
-- ============================================================

INSERT INTO pipelines (id, tenant_id, name, is_default) VALUES
    ('f0000000-0000-0000-0000-000000000002', 'e0000000-0000-0000-0000-000000000002', 'Funil de Vendas', true);

INSERT INTO pipeline_stages (id, pipeline_id, name, sort_order, color) VALUES
    ('f2000000-0000-0000-0000-000000000001', 'f0000000-0000-0000-0000-000000000002', 'Interesse', 1, '#3B82F6'),
    ('f2000000-0000-0000-0000-000000000002', 'f0000000-0000-0000-0000-000000000002', 'Avaliação', 2, '#F59E0B'),
    ('f2000000-0000-0000-0000-000000000003', 'f0000000-0000-0000-0000-000000000002', 'Orçamento', 3, '#8B5CF6'),
    ('f2000000-0000-0000-0000-000000000004', 'f0000000-0000-0000-0000-000000000002', 'Tratamento', 4, '#10B981');

-- Leads da Clínica Bella
INSERT INTO leads (tenant_id, name, email, phone, source, score, status, pipeline_stage_id, notes) VALUES
    ('e0000000-0000-0000-0000-000000000002',
     'Camila Rodrigues', 'camila@email.com', '11966661111', 'INSTAGRAM', 75, 'NEW',
     'f2000000-0000-0000-0000-000000000001', 'Interesse em limpeza de pele'),
    ('e0000000-0000-0000-0000-000000000002',
     'Juliana Moreira', 'juliana@email.com', '11966662222', 'GOOGLE', 85, 'CONTACTED',
     'f2000000-0000-0000-0000-000000000002', 'Quer fazer avaliação facial'),
    ('e0000000-0000-0000-0000-000000000002',
     'Patrícia Dias', 'patricia@email.com', '11966663333', 'REFERRAL', 90, 'QUALIFIED',
     'f2000000-0000-0000-0000-000000000003', 'Orçamento para pacote de peeling');

-- Serviços da Clínica Bella
INSERT INTO services (tenant_id, name, description, duration_minutes, price, active) VALUES
    ('e0000000-0000-0000-0000-000000000002', 'Limpeza de Pele', 'Limpeza profunda com extração', 60, 150.00, true),
    ('e0000000-0000-0000-0000-000000000002', 'Peeling Químico', 'Peeling com ácidos para renovação celular', 45, 200.00, true),
    ('e0000000-0000-0000-0000-000000000002', 'Botox', 'Aplicação de toxina botulínica', 30, 800.00, true);
