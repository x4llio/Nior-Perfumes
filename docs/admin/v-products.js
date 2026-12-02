/* المنتجات والتصنيفات */
(function () {
  var E = A.esc, PF = null, SIZES = [50, 75, 100, 125, 200];
  var BASE = '/storage/v1/object/public/catalog/';

  /* ---------- قائمة المنتجات ---------- */
  A.views.products = function () {
    return Promise.all([
      SB.get('products?select=id,slug,name,brand,active,featured,images,category_id,categories(name),product_variants(size_ml,price,sale_price,stock)&order=brand.asc,name.asc'),
      SB.get('categories?select=id,name&order=sort_order.asc')
    ]).then(function (r) {
      var list = r[0], cats = r[1];
      var rows = list.map(function (p) {
        var v = {}; (p.product_variants || []).forEach(function (x) { v[x.size_ml] = x });
        function cell(s) { var x = v[s]; if (!x) return ''; return '<div class="n"><span class="sub">' + s + ' مل:</span> ' + (x.price == null ? '<span class="sub">—</span>' : (x.sale_price ? '<s class="sub">' + A.fmt(x.price) + '</s> ' + A.fmt(x.sale_price) : A.fmt(x.price))) + (x.stock === 0 ? ' <span class="chip st-cancelled">نفد</span>' : x.stock != null ? ' <span class="sub">(' + x.stock + ')</span>' : '') + '</div>' }
        return '<tr data-s="' + E((p.name + ' ' + p.brand).toLowerCase()) + '" data-c="' + (p.category_id || '') + '" data-a="' + (p.active ? 1 : 0) + '">'
          + '<td><img class="thm" alt="" src="' + E(A.imgSrc((p.images || [])[0])) + '" loading="lazy"></td>'
          + '<td><a href="' + A.href('products', p.id) + '"><b>' + E(p.name) + '</b></a><div class="sub">' + E(p.brand) + (p.categories ? ' · ' + E(p.categories.name) : '') + '</div></td>'
          + '<td>' + (SIZES.map(cell).join('') || '<span class="sub">لا أحجام</span>') + '</td>'
          + '<td>' + (p.active ? '<span class="chip st-delivered">ظاهر</span>' : '<span class="chip st-cancelled">مخفي</span>') + '</td>'
          + '<td class="n"><a class="b sm" href="' + A.href('products', p.id) + '">تعديل</a> <button type="button" class="b sm" data-act="p-toggle" data-id="' + p.id + '" data-v="' + (p.active ? 0 : 1) + '">' + (p.active ? 'إخفاء' : 'إظهار') + '</button></td></tr>';
      }).join('');
      return {
        title: 'المنتجات', sub: list.length + ' منتج', actions: '<a class="b pri" href="#/products/new">+ منتج جديد</a>',
        html: '<div class="bar"><input type="search" id="pq" placeholder="ابحث بالاسم أو الماركة" data-live="plist" style="max-width:280px" aria-label="بحث"><select id="pc" data-live="plist" style="max-width:200px" aria-label="التصنيف"><option value="">كل التصنيفات</option>' + cats.map(function (c) { return '<option value="' + c.id + '">' + E(c.name) + '</option>' }).join('') + '</select><select id="pa" data-live="plist" style="max-width:160px" aria-label="الحالة"><option value="">الكل</option><option value="1">ظاهر</option><option value="0">مخفي</option></select></div>'
          + '<div class="tblw"><table><thead><tr><th></th><th>المنتج</th><th>الأحجام والأسعار (د.ل)</th><th>الحالة</th><th></th></tr></thead><tbody id="ptb">' + rows + '</tbody></table></div><p class="sub" id="pn"></p>'
      };
    });
  };
  A.live = A.live || {};
  A.live.plist = function () {
    var q = document.getElementById('pq').value.trim().toLowerCase(), c = document.getElementById('pc').value, a = document.getElementById('pa').value, n = 0;
    document.querySelectorAll('#ptb tr').forEach(function (tr) { var ok = (!q || tr.dataset.s.indexOf(q) > -1) && (!c || tr.dataset.c === c) && (!a || tr.dataset.a === a); tr.hidden = !ok; if (ok) n++ });
    document.getElementById('pn').textContent = n + ' نتيجة';
  };
  A.acts['p-toggle'] = function (el) {
    el.disabled = true;
    SB.patch('products', 'id=eq.' + encodeURIComponent(el.dataset.id), { active: el.dataset.v === '1' }).then(function () { A.toast('تم التحديث', 'good'); A.render() }).catch(function (e) { el.disabled = false; A.fail(e) });
  };

  /* ---------- نموذج المنتج ---------- */
  function lines(a) { return (a || []).join('، ') }
  function accTxt(a) { return (Array.isArray(a) ? a : []).map(function (t) { return t[0] + ' ' + t[1] }).join('\n') }
  function imgsHtml() {
    if (!PF.imgs.length) return '<p class="sub">لا توجد صور. أضف صورة واحدة على الأقل (الأولى هي الرئيسية).</p>';
    return '<div class="imgs">' + PF.imgs.map(function (u, i) {
      return '<div class="img"><img alt="" src="' + E(A.imgSrc(u)) + '">' + (i === 0 ? '<span class="main">الرئيسية</span>' : '') + '<div class="ia"><button type="button" data-act="img-left" data-i="' + i + '" aria-label="تحريك لليمين"' + (i === 0 ? ' disabled' : '') + '>→</button><button type="button" data-act="img-del" data-i="' + i + '" aria-label="حذف الصورة">✕</button><button type="button" data-act="img-right" data-i="' + i + '" aria-label="تحريك لليسار"' + (i === PF.imgs.length - 1 ? ' disabled' : '') + '>←</button></div></div>';
    }).join('') + '</div>';
  }
  function paintImgs() { var b = document.getElementById('imgbox'); if (b) b.innerHTML = imgsHtml() }
  function vrow(sz, v) {
    v = v || {};
    function val(x) { return x == null ? '' : x }
    return '<div class="panel" style="margin-bottom:10px"><h2>حجم ' + sz + ' مل</h2><div class="row4">'
      + '<div class="fld"><label for="pr' + sz + '">السعر (د.ل)</label><input id="pr' + sz + '" type="text" inputmode="decimal" value="' + E(val(v.price)) + '" placeholder="فارغ = لا يُباع بهذا الحجم"></div>'
      + '<div class="fld"><label for="sp' + sz + '">سعر التخفيض</label><input id="sp' + sz + '" type="text" inputmode="decimal" value="' + E(val(v.sale_price)) + '" placeholder="اختياري"></div>'
      + '<div class="fld"><label for="st' + sz + '">المخزون</label><input id="st' + sz + '" type="text" inputmode="numeric" value="' + E(val(v.stock)) + '" placeholder="فارغ = غير متتبَّع"></div>'
      + '<div class="fld"><label for="lw' + sz + '">تنبيه عند أقل من</label><input id="lw' + sz + '" type="text" inputmode="numeric" value="' + E(v.low_stock_threshold == null ? 3 : v.low_stock_threshold) + '"></div></div></div>';
  }
  A.views.products_form = null;
  var baseList = A.views.products;
  A.views.products = function (ctx) { return ctx.id ? productForm(ctx.id) : baseList(ctx) };

  function productForm(id) {
    var isNew = id === 'new';
    return Promise.all([
      isNew ? Promise.resolve([]) : SB.get('products?id=eq.' + encodeURIComponent(id) + '&select=*,product_variants(*)'),
      SB.get('categories?select=id,name&order=sort_order.asc')
    ]).then(function (r) {
      var p = r[0][0], cats = r[1];
      if (!isNew && !p) return { title: 'غير موجود', html: '<div class="panel"><p>لم نجد هذا المنتج.</p><a class="b" href="#/products">رجوع</a></div>' };
      p = p || { name: '', brand: '', slug: '', category_id: null, is_niche: false, description: '', top_notes: [], mid_notes: [], base_notes: [], accords: [], images: [], bg: '', featured: false, active: true, sort_order: 0, product_variants: [] };
      var v = {}; (p.product_variants || []).forEach(function (x) { v[x.size_ml] = x });
      PF = { id: isNew ? null : p.id, imgs: (p.images || []).slice(), orig: (p.images || []).slice(), slugTouched: !isNew };
      var html = '<form data-form="product" novalidate>'
        + '<div class="panel"><h2>المعلومات الأساسية</h2><div class="row2"><div class="fld"><label for="f-name">اسم العطر *</label><input id="f-name" type="text" maxlength="120" value="' + E(p.name) + '" data-live="pname"></div><div class="fld"><label for="f-brand">الماركة *</label><input id="f-brand" type="text" maxlength="80" value="' + E(p.brand) + '" data-live="pname"></div></div>'
        + '<div class="row3"><div class="fld"><label for="f-slug">المعرّف (إنجليزي، للرابط) *</label><input id="f-slug" type="text" dir="ltr" maxlength="80" value="' + E(p.slug) + '" data-live="pslug"><div class="hint">حروف إنجليزية صغيرة وأرقام وشرطات فقط. لا يُغيَّر بعد النشر إلا لو لزم (الروابط القديمة تتوقف).</div></div>'
        + '<div class="fld"><label for="f-cat">التصنيف</label><select id="f-cat"><option value="">بدون</option>' + cats.map(function (c) { return '<option value="' + c.id + '"' + (c.id === p.category_id ? ' selected' : '') + '>' + E(c.name) + '</option>' }).join('') + '</select></div>'
        + '<div class="fld"><label for="f-ord">ترتيب العرض</label><input id="f-ord" type="text" inputmode="numeric" value="' + E(p.sort_order || 0) + '"></div></div>'
        + '<div class="fld"><label for="f-desc">الوصف (اختياري، يظهر بدل الوصف التلقائي)</label><textarea id="f-desc" maxlength="1000">' + E(p.description || '') + '</textarea></div>'
        + '<div class="row3"><label class="chk"><input id="f-active" type="checkbox"' + (p.active ? ' checked' : '') + '> ظاهر في المتجر</label><label class="chk"><input id="f-niche" type="checkbox"' + (p.is_niche ? ' checked' : '') + '> عطر نيش</label><label class="chk"><input id="f-feat" type="checkbox"' + (p.featured ? ' checked' : '') + '> مميّز</label></div></div>'
        + '<div class="panel" style="margin-top:14px"><h2>الصور</h2><div id="imgbox">' + imgsHtml() + '</div><div class="drop"><label for="f-files" class="b">اختر صورًا من جهازك</label><input id="f-files" type="file" accept="image/jpeg,image/png,image/webp" multiple data-live="pfiles" style="display:none"><div class="hint">JPG أو PNG أو WebP. تُصغَّر تلقائيًا إلى 1600px. الحد الأقصى 5MB بعد التصغير.</div><p class="err" id="uperr" role="alert"></p></div></div>'
        + '<div style="margin-top:14px"><div class="panel" style="margin-bottom:10px"><h2>الأحجام</h2><p class="sub" style="margin:0">اكتب سعرًا للأحجام التي تبيعها فقط. <b>اترك السعر فارغًا لحذف الحجم</b> من المتجر. لتغيير حجم عطر (مثلًا من 75 إلى 50): اكتب سعر 50 وامسح سعر 75 ثم احفظ.</p></div>' + SIZES.map(function (z) { return vrow(z, v[z]) }).join('') + '</div>'
        + '<div class="panel"><h2>الروائح</h2><div class="row3"><div class="fld"><label for="f-top">المكونات الافتتاحية</label><textarea id="f-top">' + E(lines(p.top_notes)) + '</textarea><div class="hint">افصل بفاصلة (،) أو سطر جديد. بالإنجليزية ليظهر الشرح والأيقونات.</div></div><div class="fld"><label for="f-mid">القلب</label><textarea id="f-mid">' + E(lines(p.mid_notes)) + '</textarea></div><div class="fld"><label for="f-base">القاعدة</label><textarea id="f-base">' + E(lines(p.base_notes)) + '</textarea></div></div>'
        + '<div class="row2"><div class="fld"><label for="f-acc">الأكوردات (سطر لكل أكورد: الاسم ثم النسبة)</label><textarea id="f-acc" dir="ltr" placeholder="vanilla 100&#10;amber 80">' + E(accTxt(p.accords)) + '</textarea></div><div class="fld"><label for="f-bg">لون خلفية الصورة (اختياري)</label><input id="f-bg" type="text" dir="ltr" maxlength="9" value="' + E(p.bg || '') + '" placeholder="#1c1c1c"></div></div></div>'
        + '<p class="err" id="f-err" role="alert"></p><div class="bar" style="margin-top:14px"><div><button class="b pri" type="submit" id="f-save">حفظ</button> <a class="b" href="#/products">إلغاء</a></div>' + (isNew ? '' : '<button type="button" class="b dng" data-act="p-del" data-id="' + p.id + '">حذف المنتج</button>') + '</div></form>';
      return { title: isNew ? 'منتج جديد' : 'تعديل: ' + p.name, actions: '<a class="b" href="#/products">← كل المنتجات</a>', html: html };
    });
  }
  A.live.pname = function () {
    if (PF.slugTouched) return;
    var n = document.getElementById('f-name').value, b = document.getElementById('f-brand').value;
    document.getElementById('f-slug').value = A.slug(b + ' ' + n);
  };
  A.live.pslug = function () { PF.slugTouched = true };
  A.acts['img-del'] = function (el) { PF.imgs.splice(+el.dataset.i, 1); paintImgs() };
  A.acts['img-left'] = function (el) { var i = +el.dataset.i; if (i > 0) { var t = PF.imgs[i - 1]; PF.imgs[i - 1] = PF.imgs[i]; PF.imgs[i] = t; paintImgs() } };
  A.acts['img-right'] = function (el) { var i = +el.dataset.i; if (i < PF.imgs.length - 1) { var t = PF.imgs[i + 1]; PF.imgs[i + 1] = PF.imgs[i]; PF.imgs[i] = t; paintImgs() } };

  /* تصغير الصورة قبل الرفع */
  A.prepImage = function (file) {
    return new Promise(function (res, rej) {
      if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return rej(new Error('نوع الملف غير مدعوم: ' + file.name));
      if (file.size > 25 * 1024 * 1024) return rej(new Error('الصورة كبيرة جدًا: ' + file.name));
      var done = function (blob) { if (blob.size > 5 * 1024 * 1024) rej(new Error('الصورة أكبر من 5MB: ' + file.name)); else res(blob) };
      var url = URL.createObjectURL(file), im = new Image();
      im.onload = function () {
        URL.revokeObjectURL(url);
        var k = Math.min(1, 1600 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(im.naturalWidth * k)); c.height = Math.max(1, Math.round(im.naturalHeight * k));
        var cx = c.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, c.width, c.height); cx.drawImage(im, 0, 0, c.width, c.height);
        if (c.toBlob) c.toBlob(function (b) { if (b) done(b); else done(file) }, 'image/jpeg', .86); else done(file);
      };
      im.onerror = function () { URL.revokeObjectURL(url); rej(new Error('تعذّر قراءة الصورة: ' + file.name)) };
      im.src = url;
    });
  };
  A.live.pfiles = function (inp) {
    var files = Array.prototype.slice.call(inp.files || []), er = document.getElementById('uperr'); er.textContent = '';
    var slug = document.getElementById('f-slug').value.trim();
    if (!files.length) return;
    if (!/^[a-z0-9-]{1,80}$/.test(slug)) { er.textContent = 'اكتب المعرّف (slug) الإنجليزي أولًا ثم ارفع الصور.'; inp.value = ''; return }
    er.textContent = 'جارٍ رفع ' + files.length + ' صورة…';
    var errs = [], chain = Promise.resolve();
    files.forEach(function (f, i) {
      chain = chain.then(function () { return A.prepImage(f) }).then(function (blob) {
        var path = 'products/' + slug + '/' + Date.now().toString(36) + '-' + i + '.jpg';
        return SB.upload(path, blob);
      }).then(function (u) { PF.imgs.push(u); paintImgs() }).catch(function (e) { errs.push(e && e.status ? A.errText(e) : (e && e.message) || 'فشل الرفع') });
    });
    chain.then(function () { inp.value = ''; er.textContent = errs.join(' | ') });
  };

  function parseNotes(s) { return String(s || '').split(/[,،\n]+/).map(function (x) { return x.trim().replace(/[<>"`]/g, '') }).filter(Boolean).slice(0, 20) }
  function parseAcc(s, bad) {
    var out = [];
    String(s || '').split('\n').forEach(function (l) {
      l = l.trim(); if (!l) return;
      var m = l.match(/^(.+?)[\s,:|]+(\d{1,3})\s*%?$/);
      if (!m || +m[2] < 1 || +m[2] > 100) { bad.push(l); return }
      out.push([m[1].trim().toLowerCase().replace(/[<>"`]/g, ''), +m[2]]);
    });
    return out;
  }
  function optNum(id, name, errs, opt) {
    var raw = document.getElementById(id).value.trim(); if (raw === '') return null;
    var n = A.num(raw);
    if (isNaN(n) || n < 0 || (opt.int && Math.floor(n) !== n) || (opt.pos && n <= 0)) { errs.push(name); return undefined }
    return n;
  }
  A.forms.product = function (f) {
    var er = document.getElementById('f-err'), btn = document.getElementById('f-save'), errs = [];
    er.textContent = '';
    var name = f.querySelector('#f-name').value.trim().replace(/[<>"`]/g, ''), brand = f.querySelector('#f-brand').value.trim().replace(/[<>"`]/g, ''), slug = f.querySelector('#f-slug').value.trim();
    if (!name) errs.push('اسم العطر مطلوب'); if (!brand) errs.push('الماركة مطلوبة');
    if (!/^[a-z0-9-]{1,80}$/.test(slug)) errs.push('المعرّف يجب أن يكون حروفًا إنجليزية صغيرة وأرقامًا وشرطات');
    var bg = f.querySelector('#f-bg').value.trim(); if (bg && !/^#[0-9a-fA-F]{3,8}$/.test(bg)) errs.push('لون الخلفية يجب أن يكون مثل #1c1c1c');
    var ord = A.num(f.querySelector('#f-ord').value || '0'); if (isNaN(ord) || Math.floor(ord) !== ord) errs.push('ترتيب العرض رقم صحيح');
    var badAcc = [], acc = parseAcc(f.querySelector('#f-acc').value, badAcc); if (badAcc.length) errs.push('أكورد غير صحيح: ' + badAcc[0]);
    var vars = [], dels = [];
    SIZES.forEach(function (sz) {
      var e0 = errs.length, price = optNum('pr' + sz, 'سعر ' + sz + ' مل', errs, { pos: true }), sale = optNum('sp' + sz, 'سعر التخفيض ' + sz + ' مل', errs, { pos: true }), stock = optNum('st' + sz, 'مخزون ' + sz + ' مل', errs, { int: true }), lw = optNum('lw' + sz, 'حد التنبيه ' + sz + ' مل', errs, { int: true });
      if (errs.length !== e0) return;
      if (price == null) { if (sale != null) errs.push('سعر التخفيض ' + sz + ' مل يحتاج سعرًا أصليًا'); else dels.push(sz); return }
      if (sale != null && sale >= price) { errs.push('سعر التخفيض ' + sz + ' مل يجب أن يكون أقل من السعر'); return }
      vars.push({ size_ml: sz, price: price, sale_price: sale, stock: stock, low_stock_threshold: lw == null ? 3 : lw });
    });
    if (!vars.length) errs.push('أضف سعرًا لحجم واحد على الأقل');
    if (!PF.imgs.length) errs.push('أضف صورة واحدة على الأقل');
    if (errs.length) { er.textContent = errs.join(' • '); return }
    var row = { slug: slug, name: name, brand: brand, category_id: f.querySelector('#f-cat').value ? +f.querySelector('#f-cat').value : null, is_niche: f.querySelector('#f-niche').checked,
      description: f.querySelector('#f-desc').value.trim().replace(/[<>]/g, '') || null, top_notes: parseNotes(f.querySelector('#f-top').value), mid_notes: parseNotes(f.querySelector('#f-mid').value), base_notes: parseNotes(f.querySelector('#f-base').value),
      accords: acc, images: PF.imgs.slice(), bg: bg || null, featured: f.querySelector('#f-feat').checked, active: f.querySelector('#f-active').checked, sort_order: ord };
    btn.disabled = true; btn.textContent = 'جارٍ الحفظ…';
    var req = PF.id ? SB.patch('products', 'id=eq.' + PF.id, row) : SB.insert('products', row, true);
    req.then(function (r) {
      var pid = PF.id || (r && r[0] && r[0].id); if (!pid) throw new Error('لم يتم الحصول على رقم المنتج');
      return SB.upsert('product_variants', vars.map(function (v) { v.product_id = pid; return v }), 'product_id,size_ml').then(function () {
        return dels.length ? SB.del('product_variants', 'product_id=eq.' + pid + '&size_ml=in.(' + dels.join(',') + ')') : null;
      }).then(function () { return pid });
    }).then(function (pid) {
      // حذف الصور المُزالة من التخزين (إن كانت في مخزن المتجر)
      PF.orig.filter(function (u) { return PF.imgs.indexOf(u) < 0 && u.indexOf(BASE) > -1 }).forEach(function (u) { SB.removeFile(decodeURIComponent(u.split(BASE)[1])).catch(function () {}) });
      A.toast('تم حفظ المنتج', 'good'); A.refreshBadge(); location.hash = A.href('products');
    }).catch(function (e) { btn.disabled = false; btn.textContent = 'حفظ'; er.textContent = A.errText(e); if (e && e.status === 401) A.fail(e) });
  };
  A.acts['p-del'] = function (el) {
    A.ask('حذف هذا المنتج نهائيًا؟ الطلبات القديمة تحتفظ باسمه وسعره. للإخفاء فقط استخدم «إخفاء».', 'حذف', true).then(function (ok) {
      if (!ok) return;
      SB.del('products', 'id=eq.' + encodeURIComponent(el.dataset.id)).then(function () {
        PF.orig.filter(function (u) { return u.indexOf(BASE) > -1 }).forEach(function (u) { SB.removeFile(decodeURIComponent(u.split(BASE)[1])).catch(function () {}) });
        A.toast('تم الحذف', 'good'); location.hash = '#/products';
      }).catch(A.fail);
    });
  };

  /* ---------- التصنيفات ---------- */
  A.views.categories = function () {
    return Promise.all([SB.get('categories?select=*&order=sort_order.asc,id.asc'), SB.get('products?select=category_id')]).then(function (r) {
      var cnt = {}; r[1].forEach(function (p) { if (p.category_id) cnt[p.category_id] = (cnt[p.category_id] || 0) + 1 });
      var rows = r[0].map(function (c) {
        return '<tr><td><form data-form="cat-save" class="row4" style="grid-template-columns:2fr 1.5fr 80px auto auto;align-items:center"><input type="hidden" name="id" value="' + c.id + '"><input type="text" name="name" value="' + E(c.name) + '" maxlength="60" aria-label="الاسم"><input type="text" name="slug" dir="ltr" value="' + E(c.slug) + '" aria-label="المعرّف"><input type="text" name="sort_order" inputmode="numeric" value="' + c.sort_order + '" aria-label="الترتيب"><label class="chk"><input type="checkbox" name="active"' + (c.active ? ' checked' : '') + '> ظاهر</label><span><button class="b sm pri" type="submit">حفظ</button> <button class="b sm dng" type="button" data-act="cat-del" data-id="' + c.id + '" data-n="' + (cnt[c.id] || 0) + '">حذف</button></span></form><div class="sub">' + (cnt[c.id] || 0) + ' منتج</div></td></tr>';
      }).join('');
      return { title: 'التصنيفات', sub: 'تظهر كأزرار تصفية في المتجر', html: '<div class="panel" style="margin-bottom:14px"><h2>تصنيف جديد</h2><form data-form="cat-new" class="row4" style="grid-template-columns:2fr 1.5fr 80px auto;align-items:end"><div class="fld" style="margin:0"><label for="cn-n">الاسم</label><input id="cn-n" type="text" maxlength="60"></div><div class="fld" style="margin:0"><label for="cn-s">المعرّف (إنجليزي)</label><input id="cn-s" type="text" dir="ltr" maxlength="60"></div><div class="fld" style="margin:0"><label for="cn-o">الترتيب</label><input id="cn-o" type="text" inputmode="numeric" value="10"></div><button class="b pri" type="submit">إضافة</button></form><p class="err" id="cn-err" role="alert"></p></div><div class="tblw"><table><tbody>' + rows + '</tbody></table></div>' };
    });
  };
  function catRow(get) {
    var name = get('name').trim().replace(/[<>"`]/g, ''), slug = get('slug').trim() || A.slug(name), o = A.num(get('sort_order') || '0');
    if (!name) return { err: 'اكتب اسم التصنيف' };
    if (!/^[a-z0-9-]{1,60}$/.test(slug)) return { err: 'المعرّف: حروف إنجليزية صغيرة وأرقام وشرطات فقط' };
    if (isNaN(o) || Math.floor(o) !== o) return { err: 'الترتيب رقم صحيح' };
    return { row: { name: name, slug: slug, sort_order: o } };
  }
  A.forms['cat-new'] = function (f) {
    var r = catRow(function (k) { return { name: f.querySelector('#cn-n'), slug: f.querySelector('#cn-s'), sort_order: f.querySelector('#cn-o') }[k].value }), er = document.getElementById('cn-err'); er.textContent = '';
    if (r.err) { er.textContent = r.err; return }
    SB.insert('categories', r.row).then(function () { A.toast('تمت الإضافة', 'good'); A.render() }).catch(function (e) { er.textContent = A.errText(e) });
  };
  A.forms['cat-save'] = function (f) {
    var r = catRow(function (k) { return f.elements[k].value }); if (r.err) { A.toast(r.err, 'bad'); return }
    r.row.active = f.elements.active.checked;
    SB.patch('categories', 'id=eq.' + f.elements.id.value, r.row).then(function () { A.toast('تم الحفظ', 'good') }).catch(A.fail);
  };
  A.acts['cat-del'] = function (el) {
    A.ask('حذف هذا التصنيف؟' + (+el.dataset.n ? ' (' + el.dataset.n + ' منتج سيصبح بدون تصنيف)' : ''), 'حذف', true).then(function (ok) {
      if (ok) SB.del('categories', 'id=eq.' + el.dataset.id).then(function () { A.toast('تم الحذف', 'good'); A.render() }).catch(A.fail);
    });
  };
})();
