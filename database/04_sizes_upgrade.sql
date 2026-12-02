-- NOIR Perfumes - 04_sizes_upgrade.sql
-- لقاعدة بيانات شغّلتَ عليها 01_setup.sql القديمة: يسمح بأحجام 50/75/100/125/200 مل.
-- (النسخة الجديدة من 01_setup.sql تتضمنه أصلًا). آمن لإعادة التشغيل.
alter table public.product_variants drop constraint if exists product_variants_size_ml_check;
alter table public.product_variants add constraint product_variants_size_ml_check check (size_ml in (50,75,100,125,200));
