-- ============================================================
-- JGStudio — Migración del Sistema de Pagos (Stripe + Historial)
-- Ejecutar en Supabase → SQL Editor cuando se active Stripe.
-- ============================================================

-- 1) Columnas de facturación en proyectos (compatibles con lo actual)
alter table public.proyectos
    add column if not exists stripe_payment_link text,
    add column if not exists stripe_customer_id text,
    add column if not exists stripe_subscription_id text,
    add column if not exists moneda text not null default 'EUR'
        check (moneda in ('EUR', 'USD')),
    add column if not exists dia_cobro smallint default 1
        check (dia_cobro between 1 and 28);

-- 2) Historial de pagos (idempotente por stripe_event_id / stripe_session_id)
create table if not exists public.pagos (
    id                uuid primary key default gen_random_uuid(),
    proyecto_id       uuid not null references public.proyectos(id) on delete cascade,
    periodo           text not null, -- ej: '2026-12'
    monto             numeric(10, 2) not null check (monto >= 0),
    moneda            text not null default 'EUR' check (moneda in ('EUR', 'USD')),
    estado            text not null default 'pending'
                      check (estado in ('paid', 'pending', 'failed', 'refunded')),
    metodo            text not null default 'stripe'
                      check (metodo in ('stripe', 'transferencia', 'bizum', 'manual')),
    stripe_session_id text unique,
    stripe_invoice_id text unique,
    receipt_url       text,
    paid_at           timestamptz,
    created_at        timestamptz not null default now()
);

create index if not exists pagos_proyecto_periodo_idx
    on public.pagos (proyecto_id, periodo desc);

-- 3) Tiempo real
alter publication supabase_realtime add table public.pagos;

-- 4) Seguridad (Row Level Security)
-- Solo el cliente dueño del proyecto (por email autenticado) o el CEO puede leer pagos.
-- Las escrituras desde Stripe Webhook deben hacerse en servidor usando service_role.
alter table public.pagos enable row level security;

drop policy if exists "pagos_select_owner_or_ceo" on public.pagos;
create policy "pagos_select_owner_or_ceo"
    on public.pagos
    for select
    using (
        auth.jwt() ->> 'email' = 'jesusgomez.s@hotmail.com'
        or exists (
            select 1 from public.proyectos pr
            where pr.id = pagos.proyecto_id
              and pr.cliente_email = auth.jwt() ->> 'email'
        )
    );

drop policy if exists "pagos_write_ceo_only" on public.pagos;
create policy "pagos_write_ceo_only"
    on public.pagos
    for all
    using (auth.jwt() ->> 'email' = 'jesusgomez.s@hotmail.com')
    with check (auth.jwt() ->> 'email' = 'jesusgomez.s@hotmail.com');
