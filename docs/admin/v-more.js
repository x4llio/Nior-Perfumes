/* المخزون، العملاء، التقييمات، الإعدادات */
(function () {
  var E = A.esc;

  /* ---------- المخزون ---------- */
  A.views.inventory = function (ctx) {
    var f = ['low', 'out', 'untracked'].indexOf(A.q.f) > -1 ? A.q.f : '';
    return SB.get('product_variants?select=id,size_ml,price,stock,low_stock_threshold,products(id,name,brand,active)&order=product_id.asc,size_ml.asc').then(function (all) {
      all = all.filter(function (v) { return v.products && v.price != null });
      var cnt = { '': all.length, low: 0, out: 0, untracked: 0 };
      all.forEach(function (v) { if (v.stock == null) cnt.untracked++; else if (v.stock === 0) cnt.out++; else if (v.stock <= v.low_stock_threshold) cnt.low++ });
      var rows = all.filter(function (v) {
        if (f === 'out') return v.stock === 0; if (f === 'low') return v.stock != null && v.stock > 0 && v.stock <= v.low_stock_threshold; if (f === 'untracked') return v.stock == null; return true;
      });
      var tabs = '<div class="tabs">' + [['', 'الكل'], ['low', 'منخفض'], ['out', 'نفد'], ['untracked', 'غير متتبَّع']].map(function (t) { return '<a href="' + A.href('inventory', null, { f: t[0] }) + '"' + (f === t[0] ? ' aria-current="true"' : '') + '>' + t[1] + ' (' + cnt[t[0]] + ')</a>' }).join('') + '</div>';
      var tb = rows.length ? '<div class="tblw"><table><thead><tr><th>العطر</th><th>الحجم</th><th>المخزون</th><th>تنبيه عند أقل من</th><th></th></tr></thead><tbody>' + rows.map(function (v) {
        var st = v.stock == null ? '<span class="sub">غير متتبَّع</span>' : v.stock === 0 ? '<span class="chip st-cancelled">نفد</span>' : v.stock <= v.low_stock_threshold ? '<span class="chip st-pending">' + v.stock + ' (منخفض)</span>' : '<b>' + v.stock + '</b>';
        return '<tr><td>' + E(v.products.name) + '<div class="sub">' + E(v.products.brand) + (v.products.active ? '' : ' · مخفي') + '</div></td><td class="n">' + v.size_ml + ' مل</td><td>' + st + '</td>'
          + '<td><form data-form="inv-th" class="bar" style="margin:0;flex-wrap:nowrap"><input type="hidden" name="id" value="' + v.id + '"><input type="text" name="th" inputmode="numeric" value="' + v.low_stock_threshold + '" style="width:70px" aria-label="حد التنبيه"><button class="b sm" type="submit">حفظ</button></form></td>'
          + '<td><form data-form="inv-set" class="bar" style="margin:0;flex-wrap:nowrap"><input type="hidden" name="id" value="' + v.id + '"><button class="b sm" type="button" data-act="inv-d" data-d="-1" aria-label="إنقاص">−</button><input type="text" name="v" inputmode="numeric" value="' + (v.stock == null ? '' : v.stock) + '" placeholder="—" style="width:80px" aria-label="المخزون"><button class="b sm" type="button" data-act="inv-d" data-d="1" aria-label="زيادة">+</button><button class="b sm pri" type="submit">تحديث</button><button class="b sm" type="button" data-act="inv-untrack" data-id="' + v.id + '" title="تعطيل التتبع">بدون تتبع</button></form></td></tr>';
      }).join('') + '</tbody></table></div>' : '<div class="panel"><p class="empty">لا توجد عناصر في هذا التصنيف.</p></div>';
      return { title: 'المخزون', sub: 'الفارغ = غير متتبَّع (يُباع دائمًا). الطلبات تخصم من المخزون تلقائيًا، والإلغاء يعيده.', html: tabs + tb };
    });
  };
  A.acts['inv-d'] = function (el) {
    var i = el.closest('form').elements.v, n = A.num(i.value || '0'); if (isNaN(n)) n = 0; i.value = Math.max(0, Math.floor(n) + (+el.dataset.d));
  };
  A.forms['inv-set'] = function (f) {
    var raw = f.elements.v.value.trim(), n = A.num(raw);
    if (raw === '' || isNaN(n) || n < 0 || Math.floor(n) !== n) { A.toast('اكتب عددًا صحيحًا 0 أو أكثر.', 'bad'); return }
    SB.rpc('admin_set_stock', { p_variant: +f.elements.id.value, p_set: n, p_track: true }).then(function () { A.toast('تم تحديث المخزون', 'good'); A.render() }).catch(A.fail);
  };
  A.acts['inv-untrack'] = function (el) {
    A.ask('إيقاف تتبع المخزون لهذا الحجم؟ سيصبح متاحًا دائمًا.', 'إيقاف التتبع').then(function (ok) {
      if (ok) SB.rpc('admin_set_stock', { p_variant: +el.dataset.id, p_set: null, p_track: false }).then(function () { A.toast('تم', 'good'); A.render() }).catch(A.fail);
    });
  };
  A.forms['inv-th'] = function (f) {
    var n = A.num(f.elements.th.value); if (isNaN(n) || n < 0 || Math.floor(n) !== n) { A.toast('اكتب عددًا صحيحًا.', 'bad'); return }
    SB.patch('product_variants', 'id=eq.' + f.elements.id.value, { low_stock_threshold: n }).then(function () { A.toast('تم الحفظ', 'good'); A.render() }).catch(A.fail);
  };

  /* ---------- العملاء ---------- */
  A.views.customers = function () {
    return SB.rpc('admin_customers').then(function (rows) {
      var tb = rows.length ? '<div class="tblw"><table><thead><tr><th>الاسم</th><th>الهاتف</th><th>الطلبات</th><th>إجمالي المشتريات</th><th>آخر طلب</th><th></th></tr></thead><tbody id="ctb">' + rows.map(function (c) {
        return '<tr data-s="' + E((c.name + ' ' + c.phone).toLowerCase()) + '"><td>' + E(c.name) + '</td><td class="n" dir="ltr" style="text-align:right">' + E(c.phone) + '</td><td class="n">' + c.orders_count + '</td><td class="n">' + A.money(c.total_spent) + '</td><td class="n">' + (c.last_order ? A.date(c.last_order) : '—') + '</td><td class="n"><a class="b sm" href="' + A.href('orders', null, { q: c.phone }) + '">الطلبات</a> <a class="b sm" target="_blank" rel="noopener" href="' + E(A.waLink(c.phone)) + '">واتساب</a></td></tr>' }).join('') + '</tbody></table></div>' : '<div class="panel"><p class="empty">لا يوجد عملاء بعد. يظهر العميل تلقائيًا عند أول طلب.</p></div>';
      return { title: 'العملاء', sub: rows.length + ' عميل (الطلبات الملغاة غير محسوبة في الإجماليات)', html: '<div class="bar"><input type="search" data-live="clist" placeholder="ابحث بالاسم أو الهاتف" style="max-width:280px" aria-label="بحث"></div>' + tb };
    });
  };
  A.live.clist = function (el) { var q = el.value.trim().toLowerCase(); document.querySelectorAll('#ctb tr').forEach(function (tr) { tr.hidden = q && tr.dataset.s.indexOf(q) < 0 }) };

  /* ---------- التقييمات ---------- */
  A.views.reviews = function () {
    return SB.get('reviews?select=id,target,name,rating,message,created_at&order=created_at.desc&limit=200').then(function (rows) {
      var tb = rows.length ? '<div class="tblw"><table><thead><tr><th>على</th><th>الاسم</th><th>التقييم</th><th>الرسالة</th><th>التاريخ</th><th></th></tr></thead><tbody>' + rows.map(function (r) {
        return '<tr><td>' + (r.target === 'site' ? 'الموقع' : E(r.target)) + '</td><td>' + E(r.name) + '</td><td class="n" aria-label="' + r.rating + ' من 5">' + '★'.repeat(r.rating) + '<span class="sub">' + '★'.repeat(5 - r.rating) + '</span></td><td style="max-width:380px">' + E(r.message) + '</td><td class="n">' + A.date(r.created_at) + '</td><td><button type="button" class="b sm dng" data-act="rv-del" data-id="' + r.id + '">حذف</button></td></tr>' }).join('') + '</tbody></table></div>' : '<div class="panel"><p class="empty">لا توجد تقييمات.</p></div>';
      return { title: 'التقييمات', sub: 'تظهر مباشرة في الموقع. احذف أي تعليق غير مناسب من هنا.', html: tb };
    });
  };
  A.acts['rv-del'] = function (el) {
    A.ask('حذف هذا التعليق نهائيًا؟', 'حذف', true).then(function (ok) { if (ok) SB.del('reviews', 'id=eq.' + el.dataset.id).then(function () { A.toast('تم الحذف', 'good'); A.render() }).catch(A.fail) });
  };

  /* ---------- الإعدادات ---------- */
  var FIELDS = [
    ['store_name', 'اسم المتجر', 'text'], ['tagline', 'وصف قصير (الفوتر)', 'text'], ['whatsapp', 'رقم واتساب بالصيغة الدولية بدون + (مثال 218912345678)', 'tel'],
    ['address', 'العنوان', 'text'], ['hours', 'ساعات العمل', 'text'], ['instagram', 'رابط إنستغرام (https://…)', 'url'], ['facebook', 'رابط فيسبوك (https://…)', 'url'],
    ['announcement', 'شريط إعلان أعلى الموقع (اتركه فارغًا لإخفائه)', 'text'], ['delivery_fee_tripoli', 'رسوم التوصيل داخل طرابلس (د.ل)', 'text'], ['delivery_fee_other', 'رسوم التوصيل خارج طرابلس (د.ل) — اتركها فارغة لتأكيدها مع الزبون', 'text']
  ];
  A.views.settings = function () {
    return SB.get('store_settings?select=key,value').then(function (rows) {
      var s = {}; rows.forEach(function (r) { s[r.key] = r.value == null ? '' : r.value });
      var f = '<form data-form="settings" novalidate><div class="panel"><h2>بيانات المتجر</h2><div class="row2">' + FIELDS.map(function (x) { return '<div class="fld"><label for="s-' + x[0] + '">' + x[1] + '</label><input id="s-' + x[0] + '" name="' + x[0] + '" type="' + (x[2] === 'url' || x[2] === 'tel' ? 'text' : x[2]) + '"' + (x[2] === 'url' || x[2] === 'tel' ? ' dir="ltr"' : '') + ' maxlength="300" value="' + E(s[x[0]] || '') + '"></div>' }).join('') + '</div>'
        + '<label class="chk"><input type="checkbox" name="orders_enabled"' + (s.orders_enabled !== 'false' ? ' checked' : '') + '> استقبال الطلبات مفعّل (أوقفه مؤقتًا عند الإجازة أو نفاد المخزون)</label>'
        + '<p class="err" id="s-err" role="alert"></p><button class="b pri" type="submit">حفظ الإعدادات</button></div></form>'
        + '<div class="panel" style="margin-top:14px"><h2>تغيير كلمة المرور</h2><form data-form="pw" novalidate><div class="row2"><div class="fld"><label for="pw1">كلمة المرور الجديدة (10 أحرف على الأقل)</label><input id="pw1" type="password" autocomplete="new-password" dir="ltr"></div><div class="fld"><label for="pw2">أعد كتابتها</label><input id="pw2" type="password" autocomplete="new-password" dir="ltr"></div></div><p class="err" id="pw-err" role="alert"></p><button class="b" type="submit">تغيير كلمة المرور</button></form></div>';
      return { title: 'الإعدادات', sub: 'كل ما هنا يظهر في الموقع العام (لا تضع أي بيانات سرية)', html: f };
    });
  };
  A.forms.settings = function (f) {
    var er = document.getElementById('s-err'), rows = [], errs = []; er.textContent = '';
    FIELDS.forEach(function (x) { rows.push({ key: x[0], value: f.elements[x[0]].value.trim().replace(/[<>]/g, '') }) });
    var g = function (k) { return rows.filter(function (r) { return r.key === k })[0] };
    var wa = g('whatsapp').value.replace(/\D/g, ''); if (g('whatsapp').value && !/^\d{10,15}$/.test(wa)) errs.push('رقم واتساب غير صحيح (مثال 218912345678)'); g('whatsapp').value = wa;
    ['instagram', 'facebook'].forEach(function (k) { var v = g(k).value; if (v && !/^https:\/\/[^\s"'<>]+$/.test(v)) errs.push('الرابط يجب أن يبدأ بـ https://') });
    ['delivery_fee_tripoli', 'delivery_fee_other'].forEach(function (k) { var r = g(k), raw = r.value; if (raw === '') return; var n = A.num(raw); if (isNaN(n) || n < 0) errs.push('رسوم التوصيل رقم 0 أو أكثر'); else r.value = String(n) });
    if (errs.length) { er.textContent = errs.join(' • '); return }
    rows.push({ key: 'orders_enabled', value: f.elements.orders_enabled.checked ? 'true' : 'false' });
    SB.upsert('store_settings', rows, 'key').then(function () { A.toast('تم حفظ الإعدادات', 'good') }).catch(function (e) { er.textContent = A.errText(e); if (e && e.status === 401) A.fail(e) });
  };
  A.forms.pw = function (f) {
    var er = document.getElementById('pw-err'), a = f.querySelector('#pw1').value, b = f.querySelector('#pw2').value; er.textContent = '';
    if (a.length < 10) { er.textContent = 'كلمة المرور 10 أحرف على الأقل.'; return }
    if (a !== b) { er.textContent = 'كلمتا المرور غير متطابقتين.'; return }
    SB.updatePassword(a).then(function () { f.reset(); A.toast('تم تغيير كلمة المرور', 'good') }).catch(function (e) { er.textContent = A.errText(e) });
  };
})();
