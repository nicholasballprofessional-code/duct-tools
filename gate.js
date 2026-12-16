/* Powerix Labs tools sign-up screen: shown once per phone, then remembered. */
(function () {
  var URL = 'https://script.google.com/macros/s/AKfycbygajZQj1GHmErAKK0f1EBvbP5iJ106ZfupvVAXlj8vjM-cWeqE9gd1sNKxLMuUM6KvWg/exec';
  var KEY = 'powerix_signup_v1';
  try { if (localStorage.getItem(KEY)) return; } catch (e) { return; }

  var css = '#ca-gate{position:fixed;inset:0;z-index:9999;background:rgba(38,44,47,.96);overflow:auto;font:16px/1.5 Roboto,system-ui,-apple-system,"Segoe UI",sans-serif;color:#1f2427}' +
    '#ca-gate .bx{max-width:460px;margin:24px auto;background:#fff;border-radius:16px;padding:20px;border-top:5px solid #1688e8;overflow:hidden}' +
    '#ca-gate .lg{background:#05070a;margin:-20px -20px 10px;padding:14px;border-radius:11px 11px 0 0}#ca-gate .lg img{height:56px;display:block;margin:0 auto}' +
    '#ca-gate h2{margin:6px 0 4px;font-size:24px;text-align:center;color:#262c2f}' +
    '#ca-gate p{margin:0 0 12px;color:#5b6366;font-size:15px;text-align:center}' +
    '#ca-gate label{display:block;font-weight:600;margin:12px 0 4px}' +
    '#ca-gate select,#ca-gate input[type=text],#ca-gate input[type=email],#ca-gate input[type=tel]{width:100%;box-sizing:border-box;min-height:48px;font:inherit;font-size:17px;padding:8px 12px;border:1px solid #cfd4cc;border-radius:10px;background:#f7f8f5;color:#1f2427}' +
    '#ca-gate .ck{display:flex;gap:10px;align-items:flex-start;font-weight:400;font-size:15px;margin-top:14px}' +
    '#ca-gate .rl{border:0;padding:0;margin:14px 0 0}#ca-gate legend{font-weight:600;padding:0}#ca-gate .rl .ck{margin-top:8px;font-size:16px;min-height:32px;align-items:center}#ca-gate .rl input[type=text]{margin-top:8px}' +
    '#ca-gate .ck input{width:22px;height:22px;flex:none;margin-top:1px;accent-color:#1688e8}' +
    '#ca-gate button{width:100%;min-height:52px;margin-top:16px;border:0;border-radius:12px;background:#1688e8;color:#fff;font:inherit;font-weight:700;font-size:18px;cursor:pointer}' +
    '#ca-gate button[disabled]{opacity:.6}' +
    '#ca-gate .err{color:#a3361a;font-size:14px;margin-top:8px;min-height:1em}' +
    '#ca-gate .fine{font-size:13px;color:#6b7377;margin-top:12px;text-align:left}' +
    '#ca-gate .fine a,#ca-gate .ck a{color:#0f6fc4}' +
    '#ca-gate .hp{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}';

  var html = '<div class="bx" role="dialog" aria-modal="true" aria-labelledby="ca-h">' +
    '<div class="lg"><img src="logo.png" alt="Powerix Labs"></div>' +
    '<h2 id="ca-h">Free ductwork tools</h2>' +
    '<p>Register once to use the Powerix Labs calculators. They then work on this phone even without signal.</p>' +
    '<form id="ca-f" novalidate>' +
    '<label for="ca-n">Full name</label><input id="ca-n" name="name" type="text" autocomplete="name" required>' +
    '<label for="ca-c">Company</label><input id="ca-c" name="company" type="text" autocomplete="organization" required>' +
    '<label for="ca-e">Email</label><input id="ca-e" name="email" type="email" autocomplete="email" inputmode="email" required>' +
    '<label for="ca-m">Mobile number</label><input id="ca-m" name="mobile" type="tel" autocomplete="tel" inputmode="tel" required>' +
    '<label for="ca-p">Postcode (first part is fine, e.g. CF10)</label><input id="ca-p" name="postcode" type="text" autocomplete="postal-code" autocapitalize="characters" maxlength="8" required>' +
    '<label for="ca-y">Years of experience in ductwork</label><select id="ca-y" name="years" required><option value="">Choose…</option><option>Less than 1</option><option>1-2</option><option>3-5</option><option>6-10</option><option>More than 10</option></select>' +
    '<fieldset class="rl"><legend>Your role (tick all that apply)</legend>' +
    '<label class="ck"><input type="checkbox" name="role" value="Labourer"> Labourer</label>' +
    '<label class="ck"><input type="checkbox" name="role" value="Fitter"> Fitter</label>' +
    '<label class="ck"><input type="checkbox" name="role" value="Supervisor"> Supervisor</label>' +
    '<label class="ck"><input type="checkbox" name="role" value="Other" id="ca-ro"> Other</label>' +
    '<input id="ca-o" name="other" type="text" placeholder="Type your role" maxlength="60" hidden aria-label="Other role">' +
    '</fieldset>' +
    '<div class="hp" aria-hidden="true"><label for="ca-w">Website</label><input id="ca-w" name="website" type="text" tabindex="-1" autocomplete="off"></div>' +
    '<label class="ck"><input id="ca-t" type="checkbox"><span>I agree to the <a href="terms.html" target="_blank" rel="noopener">terms of use</a>, and understand Powerix Labs stores my details and may pass them to third parties for work opportunities.</span></label>' +
    '<label class="ck"><input id="ca-k" type="checkbox"><span>I\'m happy for Powerix Labs to contact me about ductwork work and opportunities. (Optional)</span></label>' +
    '<button type="submit" id="ca-b">Register and continue</button>' +
    '<div class="err" id="ca-x" role="alert"></div>' +
    '<div class="fine">Powerix Labs Ltd keeps these details in a contractor database and may share them with other construction businesses for work opportunities. See our <a href="privacy.html" target="_blank" rel="noopener">privacy notice</a>.</div>' +
    '</form></div>';

  function start() {
    if (location.pathname.indexOf('privacy') > -1) return;
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var g = document.createElement('div'); g.id = 'ca-gate'; g.innerHTML = html; document.body.appendChild(g);
    document.documentElement.style.overflow = 'hidden';
    var f = document.getElementById('ca-f'), x = document.getElementById('ca-x'), b = document.getElementById('ca-b');
    f.addEventListener('input', function () { x.textContent = ''; });
    var ro = document.getElementById('ca-ro'), oi = document.getElementById('ca-o');
    ro.addEventListener('change', function () { oi.hidden = !ro.checked; if (ro.checked) oi.focus(); });
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var v = function (id) { return document.getElementById(id).value.trim(); };
      var roles = Array.prototype.map.call(f.querySelectorAll('input[name=role]:checked'), function (i) { return i.value; });
      var d = { name: v('ca-n'), company: v('ca-c'), email: v('ca-e'), mobile: v('ca-m'), website: v('ca-w'),
        postcode: v('ca-p').toUpperCase().replace(/\s+/g, ' '), years: v('ca-y'), roles: roles.join(','), other: roles.indexOf('Other') > -1 ? v('ca-o') : '',
        consent: document.getElementById('ca-k').checked ? 'yes' : 'no', terms: document.getElementById('ca-t').checked ? 'yes' : 'no',
        device: /iPhone|iPad/.test(navigator.userAgent) ? 'iPhone/iPad' : /Android/.test(navigator.userAgent) ? 'Android' : 'Other' };
      if (!d.name) return err('Enter your name', 'ca-n');
      if (!d.company) return err('Enter your company (or "Self-employed")', 'ca-c');
      if (!/^\S+@\S+\.\S+$/.test(d.email)) return err('Enter a valid email address', 'ca-e');
      if (d.mobile.replace(/\D/g, '').length < 10) return err('Enter a valid mobile number', 'ca-m');
      if (!/^[A-Z]{1,2}[0-9][A-Z0-9]?( ?[0-9][A-Z]{2})?$/.test(d.postcode)) return err('Enter a UK postcode, or just the first part (e.g. CF10)', 'ca-p');
      if (!d.years) return err('Choose your years of experience', 'ca-y');
      if (!roles.length) return err('Tick at least one role');
      if (roles.indexOf('Other') > -1 && !d.other) return err('Type your role in the box under Other', 'ca-o');
      if (d.terms !== 'yes') return err('Tick the box to agree to the terms of use', 'ca-t');
      if (!navigator.onLine) return err('You need signal to register. Try again when you\'re connected.');
      b.disabled = true; b.textContent = 'Registering…';
      fetch(URL, { method: 'POST', mode: 'no-cors', body: new URLSearchParams(d) })
        .then(function () {
          try { localStorage.setItem(KEY, new Date().toISOString()); } catch (e) {}
          g.remove(); document.documentElement.style.overflow = '';
        })
        .catch(function () { b.disabled = false; b.textContent = 'Register and continue'; err('Couldn\'t register. Check your signal and try again.'); });
    });
    function err(m, id) { x.textContent = m; if (id) document.getElementById(id).focus(); }
    setTimeout(function () { document.getElementById('ca-n').focus(); }, 50);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
