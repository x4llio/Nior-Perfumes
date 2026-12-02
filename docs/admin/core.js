/* لوحة التحكم: الأساسيات (مساعدات، موجّه، إشعارات، تأكيدات) */
(function () {
  var A = window.A = { views: {}, acts: {}, forms: {}, tok: 0, q: {} };

  A.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] }) };
  A.num = function (v) { var n = Number(String(v == null ? '' : v).replace(/[٠-٩]/g, function (c) { return c.charCodeAt(0) - 1632 }).replace(/,/g, '').trim()); return isFinite(n) ? n : NaN };
  A.fmt = function (n) { n = Math.round((+n || 0) * 100) / 100; var p = String(n).split('.'); p[0] = p[0].replace(/\B(?=(\d{3})+(?!\d))/g, ','); return p.join('.') };
  A.money = function (n) { return A.fmt(n) + ' د.ل' };
  A.date = function (iso) { var d = new Date(iso); if (isNaN(d)) return ''; var p = function (n) { return n < 10 ? '0' + n : n }; return p(d.getDate()) + '/' + p(d.getMonth() + 1) + '/' + d.getFullYear() + ' ' + p(d.getHours()) + ':' + p(d.getMinutes()) };
  A.ST = { pending: 'قيد الانتظار', confirmed: 'مؤكد', processing: 'قيد التجهيز', shipped: 'تم الشحن', delivered: 'تم التسليم', cancelled: 'ملغي' };
  A.STORDER = ['pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled'];
  A.PAYM = { cash: 'كاش عند الاستلام', transfer: 'حوالة مصرفية' };
  A.PS = { unpaid: 'غير مدفوع', paid: 'مدفوع', refunded: 'مسترجع' };
  A.chip = function (s) { return '<span class="chip st-' + A.esc(s) + '">' + A.esc(A.ST[s] || s) + '</span>' };
  A.slug = function (s) { return String(s || '').toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80) };
  A.imgSrc = function (u) { u = String(u || ''); if (/^https:\/\//.test(u)) return u; if (/^images\//.test(u)) return '../' + u; return '../favicon.svg' };
  A.waLink = function (phone, text) { var d = String(phone || '').replace(/\D/g, ''); if (/^0/.test(d)) d = '218' + d.slice(1); return 'https://wa.me/' + d + (text ? '?text=' + encodeURIComponent(text) : '') };
  A.debounce = function (fn, ms) { var t; return function () { var a = arguments, c = this; clearTimeout(t); t = setTimeout(function () { fn.apply(c, a) }, ms) } };

  A.toast = function (msg, kind) {
    var box = document.getElementById('toasts'); if (!box) return;
    var el = document.createElement('div'); el.className = 'toast ' + (kind || ''); el.textContent = msg; box.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el) }, kind === 'bad' ? 7000 : 3500);
  };
  A.ask = function (msg, okLabel, danger) {
    return new Promise(function (res) {
      var back = document.createElement('div'); back.className = 'mback';
      back.innerHTML = '<div class="modal" role="dialog" aria-modal="true"><p>' + A.esc(msg) + '</p><div class="acts"><button type="button" class="b" data-r="0">إلغاء</button><button type="button" class="b ' + (danger ? 'dng' : 'pri') + '" data-r="1">' + A.esc(okLabel || 'تأكيد') + '</button></div></div>';
      document.body.appendChild(back);
      var done = function (v) { document.removeEventListener('keydown', key); if (back.parentNode) back.parentNode.removeChild(back); res(v) };
      var key = function (e) { if (e.key === 'Escape') done(false) };
      document.addEventListener('keydown', key);
      back.addEventListener('click', function (e) { var b = e.target.closest('[data-r]'); if (b) done(b.dataset.r === '1'); else if (e.target === back) done(false) });
      back.querySelector('[data-r="0"]').focus();
    });
  };

  var CODES = {
    FORBIDDEN: 'ليست لديك صلاحية لهذا الإجراء.', NOT_FOUND: 'العنصر غير موجود.', BAD_STOCK: 'قيمة المخزون غير صحيحة.', BAD_FEE: 'قيمة رسوم التوصيل غير صحيحة.',
    BAD_STATUS: 'حالة غير صحيحة.', BAD_TRANSITION: 'لا يمكن الانتقال لهذه الحالة من الحالة الحالية.'
  };
  A.errText = function (e) {
    if (!e) return 'حدث خطأ غير متوقع.';
    var m = String(e.message || ''), c = m.split(':')[0];
    if (CODES[c]) return CODES[c];
    if (e.code === '23505') return 'هذه القيمة مستخدمة من قبل (مكرّرة).';
    if (e.code === '23514') return 'إحدى القيم غير مقبولة (تحقق من الأسعار والأرقام).';
    if (e.code === '23503') return 'لا يمكن تنفيذ ذلك لأن العنصر مرتبط ببيانات أخرى.';
    if (e.code === '42501' || e.status === 403) return 'ليست لديك صلاحية لهذا الإجراء.';
    if (e.status === 401) return 'انتهت جلستك. سجّل الدخول من جديد.';
    if (!e.status) return 'تعذّر الاتصال بالخادم. تحقق من الإنترنت.';
    return 'حدث خطأ (' + e.status + '): ' + m.slice(0, 120);
  };
  /* يعرض الخطأ كتنبيه وبعد 401 يخرج للدخول */
  A.fail = function (e) {
    console.error('admin error', e && e.status, e && e.message);
    if (e && e.status === 401) { A.logout('انتهت جلستك. سجّل الدخول من جديد.'); return }
    A.toast(A.errText(e), 'bad');
  };

  /* ---- routing ---- */
  A.parse = function () {
    var h = (location.hash || '').replace(/^#\/?/, ''), qs = '', i = h.indexOf('?');
    if (i >= 0) { qs = h.slice(i + 1); h = h.slice(0, i) }
    var parts = h.split('/').filter(Boolean), q = {};
    qs.split('&').forEach(function (kv) { if (!kv) return; var p = kv.split('='); try { q[decodeURIComponent(p[0])] = decodeURIComponent((p[1] || '').replace(/\+/g, ' ')) } catch (e) {} });
    return { name: parts[0] || 'overview', id: parts[1] || null, q: q };
  };
  A.href = function (name, id, q) {
    var s = '#/' + name + (id ? '/' + encodeURIComponent(id) : ''), a = [];
    for (var k in (q || {})) if (q[k] !== '' && q[k] != null) a.push(encodeURIComponent(k) + '=' + encodeURIComponent(q[k]));
    return s + (a.length ? '?' + a.join('&') : '');
  };
  A.NAV = [['overview', 'نظرة عامة'], ['orders', 'الطلبات'], ['products', 'المنتجات'], ['categories', 'التصنيفات'], ['inventory', 'المخزون'], ['customers', 'العملاء'], ['reviews', 'التقييمات'], ['settings', 'الإعدادات']];
  A.shell = function () {
    var app = document.getElementById('app');
    app.className = 'app';
    app.innerHTML = '<nav class="side" aria-label="القائمة"><div class="brandn">NOIR</div>' + A.NAV.map(function (n) { return '<a class="nl" href="#/' + n[0] + '" data-nav="' + n[0] + '">' + n[1] + (n[0] === 'orders' ? '<span class="nb" id="pendbadge" hidden></span>' : '') + '</a>' }).join('')
      + '<div class="sp"></div><a class="nl" href="../" target="_blank" rel="noopener">عرض المتجر ↗</a><button type="button" class="b sm" data-act="logout">تسجيل الخروج</button></nav><main class="main" id="main" tabindex="-1"></main>';
  };
  A.refreshBadge = function () {
    SB.rpc('admin_stats', { p_days: 1 }).then(function (s) { var b = document.getElementById('pendbadge'); if (!b) return; b.hidden = !s.orders_pending; b.textContent = s.orders_pending }).catch(function () {});
  };
  A.render = function () {
    var ctx = A.parse(), main = document.getElementById('main'); if (!main) return;
    var v = A.views[ctx.name] || A.views.overview, nm = A.views[ctx.name] ? ctx.name : 'overview', t = ++A.tok;
    A.q = ctx.q;
    document.querySelectorAll('[data-nav]').forEach(function (a) { if (a.dataset.nav === nm) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current') });
    main.innerHTML = '<p class="boot">جارٍ التحميل…</p>';
    Promise.resolve().then(function () { return v(ctx) }).then(function (r) {
      if (t !== A.tok) return;
      main.innerHTML = '<div class="top"><div><h1>' + A.esc(r.title) + '</h1>' + (r.sub ? '<div class="sub">' + r.sub + '</div>' : '') + '</div><div>' + (r.actions || '') + '</div></div>' + r.html;
      document.title = r.title + ' - لوحة NOIR';
      if (r.after) r.after(main);
    }).catch(function (e) { if (t !== A.tok) return; console.error('view error', e && e.message, e && e.stack); main.innerHTML = '<div class="panel"><p>' + A.esc(A.errText(e)) + '</p><button type="button" class="b" data-act="reload">إعادة المحاولة</button></div>'; if (e && e.status === 401) A.fail(e) });
  };
  A.reload = function () { A.render() };

  /* ---- delegation ---- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act]'); if (!el || !document.getElementById('app').contains(el)) return;
    var f = A.acts[el.dataset.act]; if (f) { e.preventDefault(); f(el, e) }
  });
  document.addEventListener('submit', function (e) {
    var f = e.target.closest('form[data-form]'); if (!f) return;
    e.preventDefault(); var h = A.forms[f.dataset.form]; if (h) h(f, e);
  });
  document.addEventListener('input', function (e) {
    var el = e.target.closest('[data-live]'); if (!el) return;
    var f = A.live && A.live[el.dataset.live]; if (f) f(el);
  });
  A.acts.reload = function () { A.render() };
  A.acts.logout = function () { A.logout() };
  A.logout = function (msg) { SB.signOut().then(function () { A.showLogin(msg) }) };

  /* ---- login ---- */
  A.showLogin = function (msg) {
    A.tok++;
    document.getElementById('app').className = 'app solo';
    document.getElementById('app').innerHTML = '<div class="login"><h1>لوحة تحكم NOIR</h1><p class="sub">دخول المسؤول فقط</p><form data-form="login" novalidate>'
      + '<div class="fld"><label for="lg-e">البريد الإلكتروني</label><input id="lg-e" type="email" autocomplete="username" dir="ltr" required></div>'
      + '<div class="fld"><label for="lg-p">كلمة المرور</label><input id="lg-p" type="password" autocomplete="current-password" dir="ltr" required></div>'
      + '<button class="b pri" type="submit" style="width:100%" id="lg-b">دخول</button><p class="err" id="lg-err" role="alert">' + A.esc(msg || '') + '</p></form></div>';
    document.title = 'تسجيل الدخول - لوحة NOIR';
  };
  A.forms.login = function (f) {
    var em = f.querySelector('#lg-e').value.trim(), pw = f.querySelector('#lg-p').value, err = f.querySelector('#lg-err'), b = f.querySelector('#lg-b');
    err.textContent = ''; if (!em || !pw) { err.textContent = 'اكتب البريد وكلمة المرور.'; return }
    b.disabled = true; b.textContent = 'جارٍ الدخول…';
    SB.signIn(em, pw).then(function () { return A.verify() }).then(function () { A.start() }).catch(function (e) {
      b.disabled = false; b.textContent = 'دخول';
      if (e && e.message === 'NOT_ADMIN') { SB.signOut(); err.textContent = 'هذا الحساب ليس لديه صلاحية المسؤول.' }
      else if (e && (e.status === 400 || e.status === 401 || e.status === 422)) err.textContent = 'البريد أو كلمة المرور غير صحيحة.';
      else err.textContent = A.errText(e);
    });
  };
  A.verify = function () {
    return SB.get('admins?select=user_id').then(function (r) { if (!r || !r.length) throw new Error('NOT_ADMIN'); return r[0] });
  };
  A.start = function () { A.shell(); A.refreshBadge(); A.render() };
  window.addEventListener('hashchange', function () { if (document.getElementById('main')) A.render() });
})();
