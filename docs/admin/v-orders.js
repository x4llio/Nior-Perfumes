/* الطلبات */
(function () {
  var E = A.esc;
  var NEXT = { pending: [['confirmed', 'تأكيد الطلب']], confirmed: [['processing', 'بدء التجهيز']], processing: [['shipped', 'تم الشحن']], shipped: [['delivered', 'تم التسليم']] };
  var EVT = { created: 'تم إنشاء الطلب', fee_set: 'تثبيت رسوم التوصيل' };
  function evText(ev) {
    if (EVT[ev.event]) return EVT[ev.event] + (ev.event === 'fee_set' && ev.note ? ': ' + A.money(ev.note) : '');
    var m = ev.event.match(/^status:(.+)$/); if (m) return 'الحالة ← ' + (A.ST[m[1]] || m[1]) + (ev.note ? ' (' + ev.note + ')' : '');
    m = ev.event.match(/^payment:(.+)$/); if (m) return 'الدفع ← ' + (A.PS[m[1]] || m[1]);
    return ev.event;
  }
  function safeQ(s) { return String(s || '').replace(/[^\p{L}\p{N}\s\-+]/gu, '').trim().slice(0, 40) }

  A.views.orders = function (ctx) { return ctx.id ? detail(ctx.id) : list(ctx.q) };

  function list(q) {
    var st = A.STORDER.indexOf(q.status) > -1 ? q.status : '', sq = safeQ(q.q), from = /^\d{4}-\d{2}-\d{2}$/.test(q.from || '') ? q.from : '', to = /^\d{4}-\d{2}-\d{2}$/.test(q.to || '') ? q.to : '';
    var f = 'orders?select=id,order_number,name,phone,total,status,method,payment_method,payment_status,created_at&order=created_at.desc&limit=300';
    if (st) f += '&status=eq.' + st;
    if (sq) f += '&or=(order_number.ilike.*' + encodeURIComponent(sq) + '*,name.ilike.*' + encodeURIComponent(sq) + '*,phone.ilike.*' + encodeURIComponent(sq) + '*)';
    if (from) f += '&created_at=gte.' + from + 'T00:00:00';
    if (to) f += '&created_at=lte.' + to + 'T23:59:59';
    return Promise.all([SB.get(f), SB.rpc('admin_stats', { p_days: 1 })]).then(function (r) {
      var rows = r[0], by = r[1].by_status || {}, total = 0; A.STORDER.forEach(function (k) { total += +(by[k] || 0) });
      var tabs = '<div class="tabs"><a href="' + A.href('orders', null, { q: sq, from: from, to: to }) + '"' + (!st ? ' aria-current="true"' : '') + '>الكل (' + total + ')</a>' + A.STORDER.map(function (k) { return '<a href="' + A.href('orders', null, { status: k, q: sq, from: from, to: to }) + '"' + (st === k ? ' aria-current="true"' : '') + '>' + A.ST[k] + ' (' + (by[k] || 0) + ')</a>' }).join('') + '</div>';
      var filt = '<form data-form="osearch" class="bar noprint"><input type="hidden" name="status" value="' + E(st) + '"><input type="search" name="q" value="' + E(sq) + '" placeholder="رقم الطلب أو الاسم أو الهاتف" style="max-width:260px" aria-label="بحث"><label class="sub" style="margin:0">من <input type="text" name="from" value="' + E(from) + '" placeholder="YYYY-MM-DD" dir="ltr" style="width:130px;display:inline-block"></label><label class="sub" style="margin:0">إلى <input type="text" name="to" value="' + E(to) + '" placeholder="YYYY-MM-DD" dir="ltr" style="width:130px;display:inline-block"></label><button class="b" type="submit">بحث</button></form>';
      var body = rows.length ? '<div class="tblw"><table><thead><tr><th>الطلب</th><th>الزبون</th><th>الاستلام</th><th>الدفع</th><th>المبلغ</th><th>الحالة</th><th>التاريخ</th></tr></thead><tbody>' + rows.map(function (o) {
        return '<tr class="clk" data-act="open-order" data-id="' + E(o.id) + '"><td class="n"><a href="' + A.href('orders', o.id) + '"><b>' + E(o.order_number) + '</b></a></td><td>' + E(o.name) + '<div class="sub" dir="ltr" style="text-align:right">' + E(o.phone) + '</div></td><td>' + (o.method === 'delivery' ? 'توصيل' : 'استلام') + '</td><td>' + E(A.PAYM[o.payment_method] || '') + ' <span class="chip pay-' + E(o.payment_status) + '">' + E(A.PS[o.payment_status] || '') + '</span></td><td class="n">' + A.money(o.total) + '</td><td>' + A.chip(o.status) + '</td><td class="n">' + A.date(o.created_at) + '</td></tr>' }).join('') + '</tbody></table></div>' + (rows.length >= 300 ? '<p class="sub">يعرض أحدث 300 طلب. استخدم البحث والتاريخ لتضييق النتائج.</p>' : '') : '<div class="panel"><p class="empty">لا توجد طلبات مطابقة.</p></div>';
      return { title: 'الطلبات', sub: rows.length + ' نتيجة', html: tabs + filt + body };
    });
  }
  A.forms.osearch = function (f) { location.hash = A.href('orders', null, { status: f.elements.status.value, q: f.elements.q.value, from: f.elements.from.value.trim(), to: f.elements.to.value.trim() }) };

  function detail(id) {
    return SB.get('orders?id=eq.' + encodeURIComponent(id) + '&select=*,order_items(*),order_events(*)').then(function (r) {
      var o = r[0];
      if (!o) return { title: 'غير موجود', html: '<div class="panel"><p>لم نجد هذا الطلب.</p><a class="b" href="#/orders">رجوع</a></div>' };
      var items = (o.order_items || []).sort(function (a, b) { return a.id - b.id });
      var evs = (o.order_events || []).sort(function (a, b) { return String(a.created_at).localeCompare(b.created_at) || a.id - b.id });
      var acts = (NEXT[o.status] || []).map(function (n) { return '<button type="button" class="b pri" data-act="o-status" data-id="' + o.id + '" data-s="' + n[0] + '">' + n[1] + '</button>' }).join(' ')
        + (o.status !== 'delivered' && o.status !== 'cancelled' ? ' <button type="button" class="b dng" data-act="o-status" data-id="' + o.id + '" data-s="cancelled">إلغاء الطلب</button>' : '');
      var feeRow = o.method === 'delivery' ? (o.delivery_fee_pending
        ? '<form data-form="o-fee" class="bar" style="margin:8px 0 0"><input type="hidden" name="id" value="' + o.id + '"><span class="chip st-pending">رسوم التوصيل قيد التأكيد</span><input type="text" name="fee" inputmode="decimal" placeholder="الرسوم (د.ل)" style="max-width:130px" aria-label="الرسوم"><button class="b sm pri" type="submit">تثبيت</button></form>'
        : '<tr><td colspan="4">رسوم التوصيل</td><td class="n">' + A.money(o.delivery_fee) + '</td></tr>') : '';
      var wa = A.waLink(o.phone, 'مرحبًا ' + o.name + '، بخصوص طلبك ' + o.order_number + ' من NOIR Perfumes');
      var html = '<div class="grid2"><div>'
        + '<div class="panel" style="margin-bottom:14px"><h2>الأصناف</h2><div class="tblw" style="border:0"><table><thead><tr><th>الصنف</th><th>الحجم</th><th>الكمية</th><th>السعر</th><th>الإجمالي</th></tr></thead><tbody>'
        + items.map(function (i) { return '<tr><td>' + E(i.name) + '<div class="sub">' + E(i.brand) + '</div></td><td class="n">' + i.size_ml + ' مل</td><td class="n">' + i.qty + '</td><td class="n">' + A.fmt(i.unit_price) + '</td><td class="n">' + A.fmt(i.line_total) + '</td></tr>' }).join('')
        + '<tr><td colspan="4">مجموع الأصناف</td><td class="n">' + A.money(o.subtotal) + '</td></tr>' + (o.method === 'delivery' && !o.delivery_fee_pending ? feeRow : '') + '<tr><td colspan="4"><b>الإجمالي' + (o.delivery_fee_pending ? ' (بدون التوصيل)' : '') + '</b></td><td class="n"><b>' + A.money(o.total) + '</b></td></tr></tbody></table></div>' + (o.delivery_fee_pending ? feeRow : '') + '</div>'
        + '<div class="panel"><h2>ملاحظات داخلية</h2><form data-form="o-notes"><input type="hidden" name="id" value="' + o.id + '"><textarea name="notes" maxlength="500" aria-label="ملاحظات">' + E(o.admin_notes || '') + '</textarea><p style="margin:8px 0 0"><button class="b sm" type="submit">حفظ الملاحظات</button></p></form>' + (o.notes ? '<p class="sub">ملاحظة الزبون: ' + E(o.notes) + '</p>' : '') + '</div></div>'
        + '<div><div class="panel" style="margin-bottom:14px"><h2>الزبون</h2><p style="margin:0"><b>' + E(o.name) + '</b></p><p style="margin:4px 0" dir="ltr" class="n" style="text-align:right">' + E(o.phone) + '</p><p style="margin:8px 0"><a class="b sm" href="' + E(wa) + '" target="_blank" rel="noopener">واتساب</a> <a class="b sm" href="tel:' + E(o.phone) + '">اتصال</a> <a class="b sm" href="' + A.href('orders', null, { q: o.phone }) + '">كل طلباته</a></p>'
        + '<p class="sub" style="margin:8px 0 0">' + (o.method === 'delivery' ? 'توصيل · ' + (o.zone === 'tripoli' ? 'طرابلس' : 'خارج طرابلس') + ' · ' + E(o.area || '') : 'استلام من المحل') + '</p></div>'
        + '<div class="panel" style="margin-bottom:14px"><h2>الحالة</h2><p style="margin:0 0 10px">' + A.chip(o.status) + ' <span class="sub">' + A.date(o.created_at) + '</span></p><div class="noprint">' + acts + '</div></div>'
        + '<div class="panel" style="margin-bottom:14px"><h2>الدفع</h2><p style="margin:0 0 8px">' + E(A.PAYM[o.payment_method]) + '</p><label for="o-ps">حالة الدفع</label><select id="o-ps" data-act="o-pay" data-id="' + o.id + '">' + Object.keys(A.PS).map(function (k) { return '<option value="' + k + '"' + (k === o.payment_status ? ' selected' : '') + '>' + A.PS[k] + '</option>' }).join('') + '</select><p class="sub" style="margin:8px 0 0">الدفع الإلكتروني غير مفعّل: تسجّل الحالة يدويًا بعد استلام المبلغ أو الحوالة.</p></div>'
        + '<div class="panel"><h2>السجل</h2><ul class="tl">' + evs.map(function (ev) { return '<li><span>' + E(evText(ev)) + '</span><span class="sub n">' + A.date(ev.created_at) + '</span></li>' }).join('') + '</ul></div></div></div>';
      return { title: 'طلب ' + o.order_number, actions: '<a class="b" href="#/orders">← كل الطلبات</a> <button type="button" class="b" data-act="o-print">طباعة</button>', html: html };
    });
  }
  A.acts['o-print'] = function () { window.print() };
  function pay(id, s) { return SB.rpc('admin_set_payment_status', { p_order: id, p_status: s }) }
  A.acts['o-status'] = function (el) {
    var id = el.dataset.id, s = el.dataset.s, isCancel = s === 'cancelled';
    A.ask(isCancel ? 'إلغاء هذا الطلب؟ سيُعاد المخزون المحجوز تلقائيًا ولا يمكن التراجع.' : 'تغيير الحالة إلى «' + A.ST[s] + '»؟', isCancel ? 'إلغاء الطلب' : 'تأكيد', isCancel).then(function (ok) {
      if (!ok) return;
      el.disabled = true;
      SB.rpc('admin_set_order_status', { p_order: id, p_status: s, p_note: null }).then(function (o) {
        A.toast('تم تحديث الحالة', 'good'); A.refreshBadge();
        if (s === 'delivered' && o.payment === 'cash') return SB.get('orders?id=eq.' + id + '&select=payment_status').then(function (r) {
          if (r[0] && r[0].payment_status === 'unpaid') return A.ask('هل استلمت مبلغ الطلب كاش؟ سنسجّله «مدفوع».', 'نعم، مدفوع').then(function (y) { if (y) return pay(id, 'paid') });
        });
      }).then(function () { A.render() }).catch(function (e) { el.disabled = false; A.fail(e) });
    });
  };
  document.addEventListener('change', function (e) {
    var el = e.target.closest('[data-act="o-pay"]'); if (!el) return;
    pay(el.dataset.id, el.value).then(function () { A.toast('تم تحديث حالة الدفع', 'good'); A.render() }).catch(A.fail);
  });
  A.forms['o-notes'] = function (f) {
    SB.rpc('admin_set_order_notes', { p_order: f.elements.id.value, p_notes: f.elements.notes.value, p_fee: null }).then(function () { A.toast('تم حفظ الملاحظات', 'good') }).catch(A.fail);
  };
  A.forms['o-fee'] = function (f) {
    var n = A.num(f.elements.fee.value); if (isNaN(n) || n < 0 || f.elements.fee.value.trim() === '') { A.toast('اكتب رسومًا صحيحة (0 أو أكثر).', 'bad'); return }
    SB.rpc('admin_set_order_notes', { p_order: f.elements.id.value, p_notes: null, p_fee: n }).then(function () { A.toast('تم تثبيت رسوم التوصيل', 'good'); A.render() }).catch(A.fail);
  };
})();
