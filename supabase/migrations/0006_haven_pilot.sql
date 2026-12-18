-- Haven app pilot sign-ups from the youth QR (owner, 18 Dec 2026).
create table if not exists public.haven_pilot_signups (
  id          uuid primary key default gen_random_uuid(),
  full_name   text not null check (char_length(full_name) between 2 and 120),
  whatsapp    text not null check (whatsapp ~ '^(\+?254|0)[17][0-9]{8}$'),
  consent     boolean not null check (consent),
  created_at  timestamptz not null default now()
);

create index if not exists idx_haven_pilot_created on public.haven_pilot_signups (created_at desc);

alter table public.haven_pilot_signups enable row level security;

drop policy if exists "Anyone can join pilot" on public.haven_pilot_signups;
drop policy if exists "Admins read pilot" on public.haven_pilot_signups;
drop policy if exists "Senior admins delete pilot" on public.haven_pilot_signups;

create policy "Anyone can join pilot"
  on public.haven_pilot_signups for insert
  to anon, authenticated
  with check (true);

create policy "Admins read pilot"
  on public.haven_pilot_signups for select
  to authenticated
  using (public.is_admin());

create policy "Senior admins delete pilot"
  on public.haven_pilot_signups for delete
  to authenticated
  using (public.current_admin_role() in ('superadmin','chairman','vice_chairman','secretary'));

grant insert on public.haven_pilot_signups to anon, authenticated;
grant select, delete on public.haven_pilot_signups to authenticated;
