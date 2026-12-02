/* نقطة البداية */
(function () {
  if (!SB.ready) { document.getElementById('app').innerHTML = '<p class="boot">إعدادات الاتصال ناقصة (js/config.js).</p>'; return }
  SB.enableSession();
  if (!SB.session()) { A.showLogin(); return }
  A.verify().then(function () { A.start() }).catch(function (e) {
    if (e && e.message === 'NOT_ADMIN') { SB.signOut().then(function () { A.showLogin('هذا الحساب ليس لديه صلاحية المسؤول.') }) }
    else if (e && e.status === 401) { SB.signOut().then(function () { A.showLogin('انتهت جلستك. سجّل الدخول من جديد.') }) }
    else { A.showLogin(A.errText(e)) }
  });
})();
