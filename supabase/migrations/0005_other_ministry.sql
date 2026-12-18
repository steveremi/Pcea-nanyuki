-- Registration: "Other" ministry with free text (owner, 18 Dec 2026).
insert into public.ministries (name, sort_order)
select 'Other', 999
where not exists (select 1 from public.ministries where name = 'Other');

alter table public.registrations
  add column if not exists ministry_other text
    check (ministry_other is null or char_length(ministry_other) between 2 and 100);
