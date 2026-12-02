# مرجع قاعدة البيانات

قاعدة Postgres في Supabase. الملف المرجعي: `database/01_setup.sql` (آمن لإعادة التشغيل).

## الجداول

| الجدول | الغرض | أهم الأعمدة |
|---|---|---|
| `categories` | تصنيفات التصفية | `slug`, `name`, `sort_order`, `active` |
| `products` | العطور | `slug` (فريد، رابط العطر), `name`, `brand`, `category_id`, `is_niche`, `description`, `top_notes/mid_notes/base_notes` (text[]), `accords` (jsonb `[["vanilla",100]]`), `images` (text[]), `bg`, `featured`, `active`, `sort_order` |
| `product_variants` | الأحجام | `product_id`, `size_ml` (50/75/100/125/200), `price` (NULL = غير متاح), `sale_price`, `stock` (NULL = غير متتبَّع), `low_stock_threshold`. فريد على (product_id, size_ml) |
| `customers` | العملاء | `phone` (فريد), `name`. يُنشأ/يُحدَّث تلقائيًا عند الطلب |
| `orders` | الطلبات | `order_number` (NOIR-1001…), `idem_key` (فريد), `status`, `payment_method` (cash/transfer), `payment_status`, `method` (pickup/delivery), `zone`, `area`, `subtotal`, `delivery_fee`, `delivery_fee_pending`, `total`, `stock_reserved`, `admin_notes` |
| `order_items` | بنود الطلب | نسخة من الاسم والسعر وقت الطلب (لا تتغير لو تغير المنتج) |
| `order_events` | سجل الطلب | `event` (created / status:x / payment:x / fee_set), `actor`, `created_at` |
| `reviews` | التقييمات | `target` (`site` أو slug العطر), `name`, `rating` 1–5, `message` |
| `store_settings` | الإعدادات (مفتاح/قيمة) | `store_name, tagline, whatsapp, instagram, facebook, address, hours, announcement, delivery_fee_tripoli, delivery_fee_other, orders_enabled` |
| `admins` | المديرون | `user_id` ← `auth.users` |
| `orders_legacy` | الجدول القديم (إن وُجد) | يُترك للرجوع إليه |

## الأمان (RLS)

| من | يستطيع |
|---|---|
| **زائر** (anon) | قراءة التصنيفات والمنتجات **الظاهرة** وأحجامها والإعدادات والتقييمات؛ إضافة تقييم؛ استدعاء `place_order` فقط |
| **مستخدم مسجّل غير مدير** | نفس الزائر. لا يرى الطلبات ولا العملاء |
| **مدير** (`is_admin()`) | كل شيء في الكتالوج والإعدادات والتقييمات؛ قراءة الطلبات والعملاء؛ التعديل على الطلبات **عبر الدوال فقط** |

- لا أحد يستطيع `INSERT/UPDATE/DELETE` مباشرة على `orders`, `order_items`, `customers`, `order_events`.
- `is_admin()` و`place_order` و`admin_*` دوال `SECURITY DEFINER` بمسار بحث ثابت (`search_path`).
- دوال المدير ممنوعة عن `anon` وتتحقق من `admin_require()` داخليًا أيضًا.
- التخزين: bucket `catalog` عام للقراءة، والكتابة والحذف لـ `is_admin()` فقط، بحد 5MB وأنواع JPG/PNG/WebP.

## الدوال

| الدالة | الاستدعاء | الوظيفة |
|---|---|---|
| `place_order(p jsonb)` | الزوار | تتحقق من الاسم والهاتف والاستلام والدفع والمنطقة؛ تجمّع البنود؛ تقفل صفوف الأحجام؛ تقرأ **السعر الحالي (أو التخفيض)** من الجدول؛ تتحقق من المخزون وتخصمه؛ تحسب التوصيل من الإعدادات؛ تُنشئ الطلب بترقيم تسلسلي. تُرجع الطلب كاملًا للإيصال. كل ذلك في معاملة واحدة، فأي فشل لا يترك شيئًا |
| `admin_set_order_status(order, status, note)` | مدير | يطبّق قواعد الانتقال ويعيد المخزون عند الإلغاء |
| `admin_set_payment_status(order, status)` | مدير | غير مدفوع / مدفوع / مسترجع |
| `admin_set_order_notes(order, notes, fee)` | مدير | ملاحظات؛ تثبيت رسوم التوصيل المعلّقة. `notes = NULL` لا يغيّر الملاحظات |
| `admin_set_stock(variant, value, track)` | مدير | ضبط/إيقاف تتبع المخزون |
| `admin_customers()`, `admin_stats(days)` | مدير | تجميعات العملاء ولوحة النظرة العامة |

### قواعد `place_order`
- الرسائل عند الرفض: `BAD_NAME, BAD_PHONE, BAD_METHOD, BAD_PAYMENT, BAD_ZONE, BAD_AREA, EMPTY_CART, TOO_MANY_ITEMS, BAD_ITEM, QTY_LIMIT, OUT_OF_STOCK:<اسم>, ITEM_UNAVAILABLE:<اسم>, RATE_LIMIT, ORDERS_CLOSED`.
- **منع التكرار**: العميل يولّد `key` لكل محاولة؛ نفس المفتاح يُرجع نفس الطلب (`duplicate: true`) بدل إنشاء آخر، حتى لو ضاعت الاستجابة.
- **حد الإغراق**: 6 طلبات كحد أقصى لنفس الهاتف خلال ساعة.
- التوصيل: داخل طرابلس = `delivery_fee_tripoli`؛ خارجها = `delivery_fee_other` أو «قيد التأكيد» إن كانت فارغة.
- الكمية 1–20 للصنف.

### انتقالات الحالة
```
pending → confirmed → processing → shipped → delivered
   (يمكن القفز للأمام)        أي حالة قبل delivered → cancelled
delivered, cancelled: نهائيتان
```
الإلغاء يُرجع `stock` لكل بند له مخزون متتبَّع (مرة واحدة فقط بفضل `stock_reserved`).

## المخزون
`stock = NULL` غير متتبَّع (لا يُخصم ولا ينفد). `0` نفد. عند الطلب يُخصم ضمن نفس المعاملة، فلا يُباع أكثر من المتوفر حتى مع طلبين متزامنين (قفل `FOR UPDATE`).

## ما لم يُبنَ (عمدًا)
- لا حسابات للزبائن ولا تتبع طلب عام (يلزم تحقق هوية).
- لا بوابة دفع. `payment_status` يدوي.
- لا إرسال واتساب/بريد تلقائي من الخادم (يحتاج خدمة خارجية).
