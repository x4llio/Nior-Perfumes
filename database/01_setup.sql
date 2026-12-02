-- =====================================================================
-- NOIR Perfumes - 01_setup.sql
-- يُشغَّل مرة واحدة في Supabase > SQL Editor.  آمن لإعادة التشغيل.
-- Run once in Supabase SQL Editor. Safe to re-run (idempotent).
-- لا يحتوي أي مفاتيح أو كلمات مرور.
-- =====================================================================

-- ---------- 0) الجدول القديم orders (النسخة البسيطة) ----------
-- لو موجود جدول orders القديم (بدون order_number) نعيد تسميته بدل حذفه.
do $$
begin
  if to_regclass('public.orders') is not null
     and not exists (select 1 from information_schema.columns
                     where table_schema='public' and table_name='orders' and column_name='order_number')
     and to_regclass('public.orders_legacy') is null then
    alter table public.orders rename to orders_legacy;
  end if;
end $$;

-- ---------- 1) الإعدادات ----------
create table if not exists public.store_settings (
  key        text primary key check (char_length(key) between 1 and 60),
  value      text,
  updated_at timestamptz not null default now()
);

-- ---------- 2) التصنيفات ----------
create table if not exists public.categories (
  id         bigint generated always as identity primary key,
  slug       text not null unique check (slug ~ '^[a-z0-9-]{1,60}$'),
  name       text not null check (char_length(name) between 1 and 60),
  sort_order int  not null default 0,
  active     boolean not null default true,
  created_at timestamptz not null default now()
);

-- ---------- 3) المنتجات ----------
create table if not exists public.products (
  id          bigint generated always as identity primary key,
  slug        text not null unique check (slug ~ '^[a-z0-9-]{1,80}$'),
  name        text not null check (char_length(name) between 1 and 120),
  brand       text not null check (char_length(brand) between 1 and 80),
  category_id bigint references public.categories(id) on delete set null,
  is_niche    boolean not null default false,
  description text,
  top_notes   text[] not null default '{}',
  mid_notes   text[] not null default '{}',
  base_notes  text[] not null default '{}',
  accords     jsonb  not null default '[]',
  images      text[] not null default '{}',   -- روابط/مسارات الصور، الأولى هي الرئيسية
  bg          text,                            -- لون خلفية اختياري
  featured    boolean not null default false,
  active      boolean not null default true,
  sort_order  int not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index if not exists products_active_idx on public.products (active, brand, name);
create index if not exists products_category_idx on public.products (category_id);

-- ---------- 4) الأحجام والأسعار والمخزون ----------
-- stock = NULL  -> المخزون غير متتبَّع (متوفر دائمًا)
-- stock = 0     -> نفد
create table if not exists public.product_variants (
  id         bigint generated always as identity primary key,
  product_id bigint not null references public.products(id) on delete cascade,
  size_ml    int    not null,
  price      numeric(10,2) check (price is null or price > 0),   -- NULL = غير متاح لهذا الحجم
  sale_price numeric(10,2) check (sale_price is null or sale_price > 0),
  stock      int check (stock is null or stock >= 0),
  low_stock_threshold int not null default 3 check (low_stock_threshold >= 0),
  unique (product_id, size_ml),
  check (sale_price is null or price is null or sale_price < price)
);

-- الأحجام المسموحة: 50 / 75 / 100 / 125 / 200 مل (تعديل الشرط آمن لقاعدة موجودة)
alter table public.product_variants drop constraint if exists product_variants_size_ml_check;
alter table public.product_variants add constraint product_variants_size_ml_check check (size_ml in (50,75,100,125,200));

-- ---------- 5) العملاء ----------
create table if not exists public.customers (
  id         bigint generated always as identity primary key,
  phone      text not null unique,
  name       text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------- 6) الطلبات ----------
create sequence if not exists public.order_number_seq start 1001;

create table if not exists public.orders (
  id            uuid primary key default gen_random_uuid(),
  order_number  text not null unique,
  idem_key      text unique,
  customer_id   bigint references public.customers(id) on delete set null,
  name          text not null,
  phone         text not null,
  method        text not null check (method in ('pickup','delivery')),
  zone          text check (zone in ('tripoli','other')),
  area          text,
  payment_method text not null check (payment_method in ('cash','transfer')),
  payment_status text not null default 'unpaid' check (payment_status in ('unpaid','paid','refunded')),
  status        text not null default 'pending'
                check (status in ('pending','confirmed','processing','shipped','delivered','cancelled')),
  subtotal      numeric(10,2) not null check (subtotal >= 0),
  delivery_fee  numeric(10,2) not null default 0 check (delivery_fee >= 0),
  delivery_fee_pending boolean not null default false,
  total         numeric(10,2) not null check (total >= 0),
  stock_reserved boolean not null default true,
  notes         text,
  admin_notes   text,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create index if not exists orders_created_idx on public.orders (created_at desc);
create index if not exists orders_status_idx  on public.orders (status, created_at desc);
create index if not exists orders_phone_idx   on public.orders (phone, created_at desc);

create table if not exists public.order_items (
  id         bigint generated always as identity primary key,
  order_id   uuid not null references public.orders(id) on delete cascade,
  variant_id bigint references public.product_variants(id) on delete set null,
  product_id bigint references public.products(id) on delete set null,
  name       text not null,
  brand      text not null,
  size_ml    int  not null,
  unit_price numeric(10,2) not null,
  qty        int  not null check (qty between 1 and 20),
  line_total numeric(10,2) not null
);
create index if not exists order_items_order_idx on public.order_items (order_id);

create table if not exists public.order_events (
  id         bigint generated always as identity primary key,
  order_id   uuid not null references public.orders(id) on delete cascade,
  event      text not null,
  note       text,
  actor      uuid,
  created_at timestamptz not null default now()
);
create index if not exists order_events_order_idx on public.order_events (order_id, created_at);

-- ---------- 7) التقييمات (موجودة سابقًا - نُبقيها) ----------
create table if not exists public.reviews (
  id bigint generated always as identity primary key,
  target text not null check (char_length(target) between 1 and 80),
  name text not null check (char_length(name) between 1 and 40),
  rating smallint not null check (rating between 1 and 5),
  message text not null check (char_length(message) between 1 and 600),
  created_at timestamptz not null default now()
);
create index if not exists reviews_target_created_idx on public.reviews (target, created_at desc);

-- ---------- 8) المديرون ----------
create table if not exists public.admins (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  email      text,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql stable security definer
set search_path = public, auth
as $$ select exists (select 1 from public.admins a where a.user_id = auth.uid()) $$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- ---------- 9) updated_at ----------
create or replace function public.touch_updated_at()
returns trigger language plpgsql set search_path = public as $$
begin new.updated_at := now(); return new; end $$;

drop trigger if exists trg_products_touch on public.products;
create trigger trg_products_touch before update on public.products
  for each row execute function public.touch_updated_at();
drop trigger if exists trg_orders_touch on public.orders;
create trigger trg_orders_touch before update on public.orders
  for each row execute function public.touch_updated_at();
drop trigger if exists trg_settings_touch on public.store_settings;
create trigger trg_settings_touch before update on public.store_settings
  for each row execute function public.touch_updated_at();

-- =====================================================================
-- 10) الأمان RLS
-- =====================================================================
alter table public.store_settings    enable row level security;
alter table public.categories        enable row level security;
alter table public.products          enable row level security;
alter table public.product_variants  enable row level security;
alter table public.customers         enable row level security;
alter table public.orders            enable row level security;
alter table public.order_items       enable row level security;
alter table public.order_events      enable row level security;
alter table public.reviews           enable row level security;
alter table public.admins            enable row level security;

-- نبدأ من صفر: لا صلاحيات لأحد
revoke all on public.store_settings, public.categories, public.products, public.product_variants,
  public.customers, public.orders, public.order_items, public.order_events,
  public.reviews, public.admins from anon, authenticated;

-- الزوار: قراءة الكتالوج والإعدادات والتقييمات + إضافة تقييم
grant select on public.store_settings, public.categories, public.products,
  public.product_variants, public.reviews to anon, authenticated;
grant insert on public.reviews to anon, authenticated;

-- المدير (بعد تسجيل الدخول): كل شيء عبر سياسات is_admin()
grant select, insert, update, delete on public.store_settings, public.categories, public.products,
  public.product_variants, public.reviews to authenticated;
grant select on public.customers, public.orders, public.order_items, public.order_events to authenticated;
grant select on public.admins to authenticated;
grant usage, select on all sequences in schema public to authenticated;
grant usage on sequence public.reviews_id_seq to anon;

do $$
declare r record;
begin
  for r in select policyname, tablename from pg_policies where schemaname='public'
           and tablename in ('store_settings','categories','products','product_variants','customers',
                             'orders','order_items','order_events','reviews','admins') loop
    execute format('drop policy %I on public.%I', r.policyname, r.tablename);
  end loop;
end $$;

create policy settings_read  on public.store_settings for select to anon, authenticated using (true);
create policy settings_admin on public.store_settings for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy categories_read  on public.categories for select to anon, authenticated
  using (active or public.is_admin());
create policy categories_admin on public.categories for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy products_read  on public.products for select to anon, authenticated
  using (active or public.is_admin());
create policy products_admin on public.products for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy variants_read on public.product_variants for select to anon, authenticated
  using (public.is_admin() or exists (select 1 from public.products p where p.id = product_id and p.active));
create policy variants_admin on public.product_variants for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy reviews_read   on public.reviews for select to anon, authenticated using (true);
create policy reviews_insert on public.reviews for insert to anon, authenticated with check (true);
create policy reviews_admin  on public.reviews for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- الطلبات والعملاء: قراءة للمدير فقط. لا إدخال ولا تعديل مباشر من أي أحد (فقط عبر الدوال أدناه).
create policy customers_admin_read   on public.customers    for select to authenticated using (public.is_admin());
create policy orders_admin_read      on public.orders       for select to authenticated using (public.is_admin());
create policy order_items_admin_read on public.order_items  for select to authenticated using (public.is_admin());
create policy order_events_admin_read on public.order_events for select to authenticated using (public.is_admin());
create policy admins_self_read       on public.admins       for select to authenticated using (user_id = auth.uid());

-- =====================================================================
-- 11) دالة إنشاء الطلب (يتحقق السيرفر من كل شيء)
-- =====================================================================
-- ملخص الطلب بصيغة JSON (يُستخدم للإيصال ورسالة واتساب)
create or replace function public.order_json(p_id uuid)
returns jsonb
language sql stable security definer
set search_path = public
as $$
  select jsonb_build_object(
    'id', o.id, 'number', o.order_number, 'created_at', o.created_at,
    'name', o.name, 'phone', o.phone, 'method', o.method, 'zone', o.zone, 'area', o.area,
    'payment', o.payment_method, 'status', o.status,
    'subtotal', o.subtotal, 'delivery_fee', o.delivery_fee,
    'delivery_fee_pending', o.delivery_fee_pending, 'total', o.total,
    'items', coalesce((select jsonb_agg(jsonb_build_object(
        'name', i.name, 'brand', i.brand, 'size', i.size_ml, 'qty', i.qty,
        'price', i.unit_price, 'line', i.line_total) order by i.id)
      from public.order_items i where i.order_id = o.id), '[]'::jsonb))
  from public.orders o where o.id = p_id
$$;
revoke all on function public.order_json(uuid) from public, anon, authenticated;

create or replace function public.place_order(p jsonb)
returns jsonb
language plpgsql security definer
set search_path = public
as $$
declare
  v_key     text := nullif(trim(p->>'key'), '');
  v_name    text := regexp_replace(trim(coalesce(p->>'name','')), '\s+', ' ', 'g');
  v_phone   text := regexp_replace(coalesce(p->>'phone',''), '[^0-9+]', '', 'g');
  v_method  text := p->>'method';
  v_zone    text := p->>'zone';
  v_area    text := regexp_replace(trim(coalesce(p->>'area','')), '\s+', ' ', 'g');
  v_pay     text := p->>'payment';
  v_notes   text := nullif(left(trim(coalesce(p->>'notes','')), 300), '');
  v_enabled text;
  v_items   jsonb := p->'items';
  v_existing uuid;
  v_cust    bigint;
  v_order   uuid;
  v_num     text;
  v_sub     numeric(10,2) := 0;
  v_fee     numeric(10,2) := 0;
  v_fee_pending boolean := false;
  v_fee_txt text;
  v_n       int;
  r         record;
begin
  select value into v_enabled from public.store_settings where key = 'orders_enabled';
  if v_enabled = 'false' then raise exception 'ORDERS_CLOSED'; end if;

  -- إعادة إرسال نفس الطلب (idempotent)
  if v_key is not null then
    if char_length(v_key) > 80 then raise exception 'BAD_KEY'; end if;
    select id into v_existing from public.orders where idem_key = v_key;
    if found then return public.order_json(v_existing) || jsonb_build_object('duplicate', true); end if;
  end if;

  if char_length(v_name) < 2 or char_length(v_name) > 60 then raise exception 'BAD_NAME'; end if;
  if v_phone !~ '^\+?[0-9]{9,15}$' then raise exception 'BAD_PHONE'; end if;
  if v_method is null or v_method not in ('pickup','delivery') then raise exception 'BAD_METHOD'; end if;
  if v_pay is null or v_pay not in ('cash','transfer') then raise exception 'BAD_PAYMENT'; end if;
  if v_method = 'delivery' then
    if v_zone is null or v_zone not in ('tripoli','other') then raise exception 'BAD_ZONE'; end if;
    if char_length(v_area) < 2 or char_length(v_area) > 80 then raise exception 'BAD_AREA'; end if;
  else
    v_zone := null; v_area := '';
  end if;

  if jsonb_typeof(v_items) is distinct from 'array' then raise exception 'EMPTY_CART'; end if;
  v_n := jsonb_array_length(v_items);
  if v_n < 1 then raise exception 'EMPTY_CART'; end if;
  if v_n > 30 then raise exception 'TOO_MANY_ITEMS'; end if;
  if exists (select 1 from jsonb_array_elements(v_items) e
             where jsonb_typeof(e) <> 'object'
                or coalesce(e->>'qty','')  !~ '^[0-9]{1,3}$'
                or coalesce(e->>'size','') !~ '^[0-9]{2,3}$'
                or coalesce(e->>'id','') = ''
                or (e->>'qty')::int < 1) then
    raise exception 'BAD_ITEM';
  end if;

  -- حد بسيط ضد الإغراق: 6 طلبات لنفس الهاتف خلال ساعة
  if (select count(*) from public.orders where phone = v_phone and created_at > now() - interval '1 hour') >= 6 then
    raise exception 'RATE_LIMIT';
  end if;

  v_order := gen_random_uuid();
  v_num   := 'NOIR-' || nextval('public.order_number_seq')::text;

  insert into public.customers (phone, name) values (v_phone, v_name)
  on conflict (phone) do update set name = excluded.name, updated_at = now()
  returning id into v_cust;

  insert into public.orders (id, order_number, idem_key, customer_id, name, phone, method, zone, area,
                             payment_method, subtotal, delivery_fee, total, notes)
  values (v_order, v_num, v_key, v_cust, v_name, v_phone, v_method, v_zone, nullif(v_area,''),
          v_pay, 0, 0, 0, v_notes);

  -- البنود مجمَّعة (نفس المنتج والحجم)، مقفولة بترتيب ثابت لتجنب التعارض
  for r in
    select v.id as vid, v.size_ml, v.price, v.sale_price, v.stock,
           pr.id as pid, pr.name, pr.brand, g.qty
    from (select e->>'id' as slug, (e->>'size')::int as size_ml, sum((e->>'qty')::int)::int as qty
          from jsonb_array_elements(v_items) e group by 1, 2) g
    join public.products pr on pr.slug = g.slug and pr.active
    join public.product_variants v on v.product_id = pr.id and v.size_ml = g.size_ml
    order by v.id
    for update of v
  loop
    if r.price is null then raise exception 'ITEM_UNAVAILABLE:%', r.name; end if;
    if r.qty > 20 then raise exception 'QTY_LIMIT:%', r.name; end if;
    if r.stock is not null then
      if r.stock < r.qty then raise exception 'OUT_OF_STOCK:%', r.name; end if;
      update public.product_variants set stock = stock - r.qty where id = r.vid;
    end if;
    insert into public.order_items (order_id, variant_id, product_id, name, brand, size_ml, unit_price, qty, line_total)
    values (v_order, r.vid, r.pid, r.name, r.brand, r.size_ml, coalesce(r.sale_price, r.price), r.qty,
            coalesce(r.sale_price, r.price) * r.qty);
    v_sub := v_sub + coalesce(r.sale_price, r.price) * r.qty;
  end loop;

  -- كل بند مطلوب لازم يكون وُجد (وإلا منتج/حجم غير موجود أو غير مفعّل)
  if (select count(*) from public.order_items where order_id = v_order)
     <> (select count(*) from (select 1 from jsonb_array_elements(v_items) e
                               group by e->>'id', e->>'size') x) then
    raise exception 'ITEM_UNAVAILABLE:-';
  end if;

  if v_method = 'delivery' then
    select value into v_fee_txt from public.store_settings
      where key = case when v_zone = 'tripoli' then 'delivery_fee_tripoli' else 'delivery_fee_other' end;
    if v_fee_txt is null or v_fee_txt !~ '^[0-9]+(\.[0-9]+)?$' then
      v_fee := 0; v_fee_pending := true;
    else
      v_fee := v_fee_txt::numeric;
    end if;
  end if;

  update public.orders set subtotal = v_sub, delivery_fee = v_fee,
         delivery_fee_pending = v_fee_pending, total = v_sub + v_fee
   where id = v_order;
  insert into public.order_events (order_id, event) values (v_order, 'created');

  return public.order_json(v_order);
exception
  when unique_violation then
    if v_key is not null then
      select id into v_existing from public.orders where idem_key = v_key;
      if found then return public.order_json(v_existing) || jsonb_build_object('duplicate', true); end if;
    end if;
    raise;
end $$;

revoke all on function public.place_order(jsonb) from public;
grant execute on function public.place_order(jsonb) to anon, authenticated;

-- =====================================================================
-- 12) دوال المدير
-- =====================================================================
create or replace function public.admin_require()
returns void language plpgsql stable security definer set search_path = public as $$
begin if not public.is_admin() then raise exception 'FORBIDDEN'; end if; end $$;
revoke all on function public.admin_require() from public, anon, authenticated;

create or replace function public.admin_set_order_status(p_order uuid, p_status text, p_note text default null)
returns jsonb
language plpgsql security definer set search_path = public as $$
declare o public.orders%rowtype; ok boolean;
begin
  perform public.admin_require();
  select * into o from public.orders where id = p_order for update;
  if not found then raise exception 'NOT_FOUND'; end if;
  if p_status = o.status then return public.order_json(o.id); end if;
  ok := case o.status
    when 'pending'    then p_status in ('confirmed','processing','shipped','delivered','cancelled')
    when 'confirmed'  then p_status in ('processing','shipped','delivered','cancelled')
    when 'processing' then p_status in ('shipped','delivered','cancelled')
    when 'shipped'    then p_status in ('delivered','cancelled')
    else false end;
  if not ok then raise exception 'BAD_TRANSITION:%->%', o.status, p_status; end if;

  if p_status = 'cancelled' and o.stock_reserved then
    update public.product_variants v set stock = v.stock + i.qty
      from public.order_items i
     where i.order_id = o.id and i.variant_id = v.id and v.stock is not null;
    update public.orders set stock_reserved = false where id = o.id;
  end if;
  update public.orders set status = p_status where id = o.id;
  insert into public.order_events (order_id, event, note, actor)
    values (o.id, 'status:' || p_status, left(p_note, 300), auth.uid());
  return public.order_json(o.id);
end $$;

create or replace function public.admin_set_payment_status(p_order uuid, p_status text)
returns void language plpgsql security definer set search_path = public as $$
begin
  perform public.admin_require();
  if p_status not in ('unpaid','paid','refunded') then raise exception 'BAD_STATUS'; end if;
  update public.orders set payment_status = p_status where id = p_order;
  if not found then raise exception 'NOT_FOUND'; end if;
  insert into public.order_events (order_id, event, actor) values (p_order, 'payment:' || p_status, auth.uid());
end $$;

create or replace function public.admin_set_order_notes(p_order uuid, p_notes text, p_fee numeric default null)
returns void language plpgsql security definer set search_path = public as $$
declare o public.orders%rowtype;
begin
  perform public.admin_require();
  select * into o from public.orders where id = p_order for update;
  if not found then raise exception 'NOT_FOUND'; end if;
  -- NULL = لا تغيّر الملاحظات (نص فارغ = امسحها)
  if p_notes is not null then update public.orders set admin_notes = left(p_notes, 500) where id = p_order; end if;
  if p_fee is not null then
    if p_fee < 0 then raise exception 'BAD_FEE'; end if;
    update public.orders set delivery_fee = p_fee, delivery_fee_pending = false,
           total = subtotal + p_fee where id = p_order;
    insert into public.order_events (order_id, event, note, actor)
      values (p_order, 'fee_set', p_fee::text, auth.uid());
  end if;
end $$;

create or replace function public.admin_set_stock(p_variant bigint, p_set int, p_track boolean default true)
returns void language plpgsql security definer set search_path = public as $$
begin
  perform public.admin_require();
  if p_track and (p_set is null or p_set < 0) then raise exception 'BAD_STOCK'; end if;
  update public.product_variants set stock = case when p_track then p_set else null end where id = p_variant;
  if not found then raise exception 'NOT_FOUND'; end if;
end $$;

create or replace function public.admin_customers()
returns table (id bigint, name text, phone text, orders_count bigint, total_spent numeric,
               last_order timestamptz, first_order timestamptz)
language plpgsql stable security definer set search_path = public as $$
begin
  perform public.admin_require();
  return query
  select c.id, c.name, c.phone,
         count(o.id) filter (where o.status <> 'cancelled'),
         coalesce(sum(o.total) filter (where o.status <> 'cancelled'), 0),
         max(o.created_at), min(o.created_at)
  from public.customers c left join public.orders o on o.customer_id = c.id
  group by c.id order by max(o.created_at) desc nulls last;
end $$;

create or replace function public.admin_stats(p_days int default 30)
returns jsonb
language plpgsql stable security definer set search_path = public as $$
declare v_days int := least(greatest(coalesce(p_days,30),1),365); v jsonb;
begin
  perform public.admin_require();
  select jsonb_build_object(
    'orders_total',   (select count(*) from public.orders),
    'orders_pending', (select count(*) from public.orders where status = 'pending'),
    'orders_period',  (select count(*) from public.orders where created_at >= now() - make_interval(days => v_days)),
    'revenue_period', (select coalesce(sum(total),0) from public.orders
                       where status <> 'cancelled' and created_at >= now() - make_interval(days => v_days)),
    'revenue_delivered', (select coalesce(sum(total),0) from public.orders where status = 'delivered'),
    'customers',      (select count(*) from public.customers),
    'products',       (select count(*) from public.products where active),
    'by_status', coalesce((select jsonb_object_agg(status, c) from
                  (select status, count(*) c from public.orders group by status) s), '{}'::jsonb),
    'daily', coalesce((select jsonb_agg(jsonb_build_object('d', d::date,
                'orders', coalesce(x.c,0), 'revenue', coalesce(x.s,0)) order by d)
              from generate_series(current_date - (v_days - 1), current_date, interval '1 day') d
              left join (select created_at::date dd, count(*) c, sum(total) s from public.orders
                         where status <> 'cancelled' group by 1) x on x.dd = d::date), '[]'::jsonb),
    'top_products', coalesce((select jsonb_agg(t) from (
                select i.name, i.brand, sum(i.qty)::int qty, sum(i.line_total) revenue
                from public.order_items i join public.orders o on o.id = i.order_id
                where o.status <> 'cancelled' and o.created_at >= now() - make_interval(days => v_days)
                group by i.name, i.brand order by sum(i.qty) desc limit 5) t), '[]'::jsonb),
    'low_stock', coalesce((select jsonb_agg(t) from (
                select pr.name, pr.brand, v.id variant_id, v.size_ml, v.stock, v.low_stock_threshold
                from public.product_variants v join public.products pr on pr.id = v.product_id
                where pr.active and v.stock is not null and v.stock <= v.low_stock_threshold
                order by v.stock, pr.name limit 30) t), '[]'::jsonb)
  ) into v;
  return v;
end $$;

do $$
declare f text;
begin
  foreach f in array array[
    'admin_set_order_status(uuid,text,text)', 'admin_set_payment_status(uuid,text)',
    'admin_set_order_notes(uuid,text,numeric)', 'admin_set_stock(bigint,int,boolean)',
    'admin_customers()', 'admin_stats(int)'] loop
    execute format('revoke all on function public.%s from public, anon', f);
    execute format('grant execute on function public.%s to authenticated', f);
  end loop;
end $$;

-- =====================================================================
-- 13) تخزين الصور (Storage): bucket عام للقراءة، الكتابة للمدير فقط
-- =====================================================================
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('catalog', 'catalog', true, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = true, file_size_limit = 5242880,
  allowed_mime_types = array['image/jpeg','image/png','image/webp'];

drop policy if exists "catalog public read"  on storage.objects;
drop policy if exists "catalog admin insert" on storage.objects;
drop policy if exists "catalog admin update" on storage.objects;
drop policy if exists "catalog admin delete" on storage.objects;
create policy "catalog public read"  on storage.objects for select using (bucket_id = 'catalog');
create policy "catalog admin insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'catalog' and public.is_admin());
create policy "catalog admin update" on storage.objects for update to authenticated
  using (bucket_id = 'catalog' and public.is_admin()) with check (bucket_id = 'catalog' and public.is_admin());
create policy "catalog admin delete" on storage.objects for delete to authenticated
  using (bucket_id = 'catalog' and public.is_admin());

-- =====================================================================
-- 14) إعدادات افتراضية (لا تستبدل قيمًا موجودة)
-- =====================================================================
insert into public.store_settings (key, value) values
  ('store_name',           'NOIR Perfumes'),
  ('tagline',              'عطور أصلية في طرابلس، ليبيا.'),
  ('whatsapp',             ''),
  ('instagram',            'https://www.instagram.com/x4llio/'),
  ('facebook',             'https://www.instagram.com/x4llio/'),
  ('address',              'النوفليين، طرابلس'),
  ('hours',                'من 10 صباحًا حتى 10 مساءً'),
  ('announcement',         ''),
  ('currency',             'د.ل'),
  ('delivery_fee_tripoli', '15'),
  ('delivery_fee_other',   ''),
  ('orders_enabled',       'true')
on conflict (key) do nothing;
