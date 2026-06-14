-- Ensure users created before the profile trigger was installed can own listings.
insert into public.profiles (id, full_name)
select
  id,
  coalesce(raw_user_meta_data->>'full_name', '')
from auth.users
on conflict (id) do nothing;
