-- Replace the email below with the email address used by your MagnusBane admin account.
-- Run this in Supabase SQL Editor while signed in as the project owner.
update public.profiles p
set is_admin = true
from auth.users u
where p.id = u.id
  and u.email = 'YOUR_ADMIN_EMAIL_HERE';

-- Allow admins to add and manage catalogue records. Keep this policy scoped to authenticated admins.
create policy "Admins can insert shows"
on public.shows for insert to authenticated
with check (exists (
  select 1 from public.profiles p
  where p.id = auth.uid() and p.is_admin = true
));

create policy "Admins can update shows"
on public.shows for update to authenticated
using (exists (
  select 1 from public.profiles p
  where p.id = auth.uid() and p.is_admin = true
))
with check (exists (
  select 1 from public.profiles p
  where p.id = auth.uid() and p.is_admin = true
));
