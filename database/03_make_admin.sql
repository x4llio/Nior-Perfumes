-- NOIR Perfumes - 03_make_admin.sql
-- بعد إنشاء مستخدم المدير من Supabase > Authentication > Users > Add user،
-- ضع بريده بدل YOUR_EMAIL_HERE ثم شغّل الملف. لا تكتب كلمة المرور هنا أبدًا.
insert into public.admins (user_id, email)
select id, email from auth.users where lower(email) = lower('YOUR_EMAIL_HERE')
on conflict (user_id) do nothing;

-- تحقق: لازم يظهر صف واحد على الأقل
select user_id, email from public.admins;
