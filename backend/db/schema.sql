-- SafeDhaan PostgreSQL starter schema
-- Do not store plaintext KYC documents or secrets in these tables.

create table organizations (
  id text primary key,
  type text not null check (type in ('miller', 'buyer', 'logistics_partner', 'lab', 'internal')),
  legal_name text not null,
  display_name text not null,
  status text not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table users (
  id text primary key,
  organization_id text references organizations(id),
  role text not null,
  phone_hash text,
  email_hash text,
  status text not null default 'active',
  last_login_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table buyer_profiles (
  organization_id text primary key references organizations(id),
  score integer not null default 0,
  order_limit_paise bigint not null default 0,
  gst_status text not null default 'pending',
  pan_status text not null default 'pending',
  bank_status text not null default 'pending',
  digilocker_status text not null default 'not_requested',
  gst_filings_last_12_months integer not null default 0,
  completed_orders integer not null default 0,
  dispute_count integer not null default 0,
  risk_status text not null default 'review',
  last_verified_at timestamptz
);

create table orders (
  id text primary key,
  buyer_org_id text not null references organizations(id),
  miller_org_id text not null references organizations(id),
  status text not null,
  grade text not null,
  quantity_tonnes numeric(12, 3) not null,
  price_per_tonne_paise bigint not null,
  total_amount_paise bigint not null,
  specifications_json jsonb not null default '{}',
  delivery_address_json jsonb not null default '{}',
  risk_hold_reason text,
  accepted_at timestamptz,
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table escrow_accounting (
  id text primary key,
  order_id text not null references orders(id),
  provider text not null,
  provider_reference text,
  status text not null default 'not_started',
  expected_amount_paise bigint not null,
  received_amount_paise bigint not null default 0,
  released_amount_paise bigint not null default 0,
  refunded_amount_paise bigint not null default 0,
  fee_amount_paise bigint not null default 0,
  last_reconciled_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table evidence_files (
  id text primary key,
  order_id text references orders(id),
  dispute_id text,
  type text not null,
  object_key text not null,
  sha256_hash text not null,
  uploaded_by text references users(id),
  visibility text not null default 'restricted',
  retention_until timestamptz,
  created_at timestamptz not null default now()
);

create table disputes (
  id text primary key,
  order_id text not null references orders(id),
  raised_by_user_id text references users(id),
  status text not null default 'open',
  reason text not null,
  buyer_claim_json jsonb not null default '{}',
  miller_response text,
  lab_due_at timestamptz,
  resolved_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table audit_events (
  id bigserial primary key,
  actor_user_id text references users(id),
  actor_type text not null,
  entity_type text not null,
  entity_id text not null,
  action text not null,
  before_hash text,
  after_hash text,
  metadata_json jsonb not null default '{}',
  created_at timestamptz not null default now()
);

create index idx_orders_status_created on orders(status, created_at desc);
create index idx_orders_buyer_created on orders(buyer_org_id, created_at desc);
create index idx_orders_miller_created on orders(miller_org_id, created_at desc);
create index idx_audit_entity_created on audit_events(entity_type, entity_id, created_at desc);
