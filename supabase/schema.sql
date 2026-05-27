create extension if not exists "pgcrypto";

create type user_role as enum ('admin', 'manager', 'sales_agent');

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text not null,
  role user_role not null default 'sales_agent',
  avatar_url text,
  manager_id uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.project_leads (
  id uuid primary key default gen_random_uuid(),
  project_name text not null,
  developer text,
  general_contractor text,
  project_management text,
  mechanical_consultant text,
  mechanical_contractor text,
  bidders text[] default '{}',
  status text not null default 'New',
  assigned_to uuid references public.profiles(id) on delete set null,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  next_follow_up_date date
);

create table if not exists public.companies (
  id uuid primary key default gen_random_uuid(),
  company_name text not null,
  industry text,
  website text,
  phone text,
  email text,
  address text,
  contact_person text,
  company_type text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.contacts (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  email text,
  phone text,
  company_id uuid references public.companies(id) on delete set null,
  position text,
  address text,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.deals (
  id uuid primary key default gen_random_uuid(),
  deal_name text not null,
  project_lead_id uuid references public.project_leads(id) on delete set null,
  company_id uuid references public.companies(id) on delete set null,
  contact_id uuid references public.contacts(id) on delete set null,
  deal_value numeric(14,2) default 0,
  stage text not null default 'Prospecting',
  probability integer default 10 check (probability >= 0 and probability <= 100),
  expected_close_date date,
  assigned_to uuid references public.profiles(id) on delete set null,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.proposals (
  id uuid primary key default gen_random_uuid(),
  proposal_number text not null,
  proposal_amount numeric(14,2) default 0,
  project_lead_id uuid references public.project_leads(id) on delete set null,
  deal_id uuid references public.deals(id) on delete set null,
  status text not null default 'Draft',
  date_sent date,
  valid_until date,
  assigned_to uuid references public.profiles(id) on delete set null,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  project_lead_id uuid references public.project_leads(id) on delete cascade,
  contact_id uuid references public.contacts(id) on delete cascade,
  company_id uuid references public.companies(id) on delete cascade,
  deal_id uuid references public.deals(id) on delete cascade,
  assigned_to uuid references public.profiles(id) on delete set null,
  due_date date,
  priority text default 'Medium',
  status text default 'Pending',
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.notes (
  id uuid primary key default gen_random_uuid(),
  related_type text not null,
  related_id uuid not null,
  author_id uuid references public.profiles(id) on delete set null default auth.uid(),
  content text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.activities (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete set null default auth.uid(),
  action text not null,
  related_type text,
  related_id uuid,
  description text,
  created_at timestamptz not null default now()
);

create table if not exists public.communication_logs (
  id uuid primary key default gen_random_uuid(),
  type text not null,
  project_lead_id uuid references public.project_leads(id) on delete cascade,
  contact_id uuid references public.contacts(id) on delete cascade,
  company_id uuid references public.companies(id) on delete cascade,
  deal_id uuid references public.deals(id) on delete cascade,
  date date,
  summary text not null,
  outcome text,
  next_action text,
  created_by uuid references public.profiles(id) on delete set null default auth.uid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_project_leads_status on public.project_leads(status);
create index if not exists idx_project_leads_assigned_to on public.project_leads(assigned_to);
create index if not exists idx_project_leads_project_developer on public.project_leads(project_name, developer);
create index if not exists idx_contacts_company_id on public.contacts(company_id);
create index if not exists idx_deals_stage on public.deals(stage);
create index if not exists idx_deals_assigned_to on public.deals(assigned_to);
create index if not exists idx_proposals_status on public.proposals(status);
create index if not exists idx_tasks_due_date on public.tasks(due_date);
create index if not exists idx_tasks_assigned_to on public.tasks(assigned_to);
create index if not exists idx_activities_related on public.activities(related_type, related_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create or replace function public.create_profile_for_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email, role)
  values (new.id, new.raw_user_meta_data->>'full_name', new.email, 'sales_agent')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.create_profile_for_new_user();

create or replace function public.current_user_role()
returns user_role
language sql
security definer
stable
as $$
  select role from public.profiles where id = auth.uid()
$$;

create or replace function public.is_manager_for(user_id uuid)
returns boolean
language sql
security definer
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = user_id and manager_id = auth.uid()
  )
$$;

create or replace function public.can_access_assigned(user_id uuid)
returns boolean
language sql
security definer
stable
as $$
  select public.current_user_role() = 'admin'
    or user_id = auth.uid()
    or (public.current_user_role() = 'manager' and public.is_manager_for(user_id))
$$;

do $$
declare table_name text;
begin
  foreach table_name in array array['profiles','project_leads','contacts','companies','deals','proposals','tasks','notes','activities','communication_logs']
  loop
    execute format('alter table public.%I enable row level security', table_name);
  end loop;
end $$;

drop policy if exists "Users can view profiles" on public.profiles;
drop policy if exists "Users can update own profile" on public.profiles;
drop policy if exists "Admins can manage profiles" on public.profiles;
drop policy if exists "Assigned lead access" on public.project_leads;
drop policy if exists "Lead insert for authenticated users" on public.project_leads;
drop policy if exists "Lead update by assigned team" on public.project_leads;
drop policy if exists "Lead delete by admins" on public.project_leads;
drop policy if exists "Authenticated select companies" on public.companies;
drop policy if exists "Manager admin manage companies" on public.companies;
drop policy if exists "Authenticated select contacts" on public.contacts;
drop policy if exists "Authenticated manage contacts" on public.contacts;
drop policy if exists "Deal select by assigned team" on public.deals;
drop policy if exists "Deal manage by assigned team" on public.deals;
drop policy if exists "Proposal select by assigned team" on public.proposals;
drop policy if exists "Proposal manage by assigned team" on public.proposals;
drop policy if exists "Task select by assigned team" on public.tasks;
drop policy if exists "Task manage by assigned team" on public.tasks;
drop policy if exists "Authenticated notes" on public.notes;
drop policy if exists "Authenticated activities" on public.activities;
drop policy if exists "Authenticated communication logs" on public.communication_logs;

create policy "Users can view profiles" on public.profiles for select using (auth.uid() is not null);
create policy "Users can update own profile" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());
create policy "Admins can manage profiles" on public.profiles for all using (public.current_user_role() = 'admin') with check (public.current_user_role() = 'admin');

create policy "Assigned lead access" on public.project_leads for select using (public.can_access_assigned(assigned_to) or assigned_to is null);
create policy "Lead insert for authenticated users" on public.project_leads for insert with check (auth.uid() is not null);
create policy "Lead update by assigned team" on public.project_leads for update using (public.can_access_assigned(assigned_to) or public.current_user_role() in ('admin','manager')) with check (auth.uid() is not null);
create policy "Lead delete by admins" on public.project_leads for delete using (public.current_user_role() = 'admin');

create policy "Authenticated select companies" on public.companies for select using (auth.uid() is not null);
create policy "Manager admin manage companies" on public.companies for all using (public.current_user_role() in ('admin','manager')) with check (public.current_user_role() in ('admin','manager'));

create policy "Authenticated select contacts" on public.contacts for select using (auth.uid() is not null);
create policy "Authenticated manage contacts" on public.contacts for all using (auth.uid() is not null) with check (auth.uid() is not null);

create policy "Deal select by assigned team" on public.deals for select using (public.can_access_assigned(assigned_to) or assigned_to is null);
create policy "Deal manage by assigned team" on public.deals for all using (public.can_access_assigned(assigned_to) or public.current_user_role() in ('admin','manager')) with check (auth.uid() is not null);

create policy "Proposal select by assigned team" on public.proposals for select using (public.can_access_assigned(assigned_to) or assigned_to is null);
create policy "Proposal manage by assigned team" on public.proposals for all using (public.can_access_assigned(assigned_to) or public.current_user_role() in ('admin','manager')) with check (auth.uid() is not null);

create policy "Task select by assigned team" on public.tasks for select using (public.can_access_assigned(assigned_to) or assigned_to is null);
create policy "Task manage by assigned team" on public.tasks for all using (public.can_access_assigned(assigned_to) or public.current_user_role() in ('admin','manager')) with check (auth.uid() is not null);

create policy "Authenticated notes" on public.notes for all using (auth.uid() is not null) with check (auth.uid() is not null);
create policy "Authenticated activities" on public.activities for all using (auth.uid() is not null) with check (auth.uid() is not null);
create policy "Authenticated communication logs" on public.communication_logs for all using (auth.uid() is not null) with check (auth.uid() is not null);

drop trigger if exists set_profiles_updated_at on public.profiles;
drop trigger if exists set_project_leads_updated_at on public.project_leads;
drop trigger if exists set_contacts_updated_at on public.contacts;
drop trigger if exists set_companies_updated_at on public.companies;
drop trigger if exists set_deals_updated_at on public.deals;
drop trigger if exists set_proposals_updated_at on public.proposals;
drop trigger if exists set_tasks_updated_at on public.tasks;
drop trigger if exists set_notes_updated_at on public.notes;
drop trigger if exists set_communication_logs_updated_at on public.communication_logs;

create trigger set_profiles_updated_at before update on public.profiles for each row execute function public.set_updated_at();
create trigger set_project_leads_updated_at before update on public.project_leads for each row execute function public.set_updated_at();
create trigger set_contacts_updated_at before update on public.contacts for each row execute function public.set_updated_at();
create trigger set_companies_updated_at before update on public.companies for each row execute function public.set_updated_at();
create trigger set_deals_updated_at before update on public.deals for each row execute function public.set_updated_at();
create trigger set_proposals_updated_at before update on public.proposals for each row execute function public.set_updated_at();
create trigger set_tasks_updated_at before update on public.tasks for each row execute function public.set_updated_at();
create trigger set_notes_updated_at before update on public.notes for each row execute function public.set_updated_at();
create trigger set_communication_logs_updated_at before update on public.communication_logs for each row execute function public.set_updated_at();
