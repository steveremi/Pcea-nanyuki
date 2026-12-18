-- Survey: 5 questions on how the church serves young people (owner, 18 Dec 2026).
-- All nullable so earlier responses and the old form keep working.
alter table public.survey_responses
  add column if not exists church_understands_youth text
    check (church_understands_youth in ('yes','somewhat','no')),
  add column if not exists wants_counselling_dept text
    check (wants_counselling_dept in ('yes','no','not_sure')),
  add column if not exists why_youth_leaving text check (char_length(why_youth_leaving) <= 2000),
  add column if not exists tech_in_worship text check (char_length(tech_in_worship) <= 2000),
  add column if not exists youth_service_ideas text check (char_length(youth_service_ideas) <= 2000);
