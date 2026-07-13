-- Public views + clicks counter — locked down so the anon key can ONLY
-- increment via the RPC below. Run this in the Supabase SQL editor.

-- 1) Single-row counters table.
create table if not exists public.counters (
  id smallint primary key default 1,
  views bigint not null default 0,
  clicks bigint not null default 0,
  constraint counters_singleton check (id = 1)
);

insert into public.counters (id) values (1)
on conflict (id) do nothing;

-- 2) Enable RLS and grant NO direct table access to anon.
alter table public.counters enable row level security;
-- (No policies for anon => anon cannot select/insert/update the table directly.)

-- 3) security definer RPC: the ONLY way the anon key can touch the counters.
--    It increments and returns the new totals. Amount is clamped server-side.
create or replace function public.increment_counter(p_kind text, p_amount int default 1)
returns table (views bigint, clicks bigint)
language plpgsql
security definer
set search_path = public
as $$
declare
  amt int := greatest(1, least(coalesce(p_amount, 1), 50));
begin
  if p_kind = 'view' then
    update public.counters set views = views + 1 where id = 1;
  elsif p_kind = 'click' then
    update public.counters set clicks = clicks + amt where id = 1;
  else
    raise exception 'invalid kind';
  end if;

  return query select c.views, c.clicks from public.counters c where c.id = 1;
end;
$$;

-- 4) Read-only totals (no increment) for the GET path.
create or replace function public.get_counters()
returns table (views bigint, clicks bigint)
language sql
security definer
set search_path = public
as $$
  select views, clicks from public.counters where id = 1;
$$;

-- 5) Expose the functions to the anon role; revoke everything else.
revoke all on function public.increment_counter(text, int) from public;
revoke all on function public.get_counters() from public;
grant execute on function public.increment_counter(text, int) to anon;
grant execute on function public.get_counters() to anon;
