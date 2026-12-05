/* ═══════════════════════════════════════════════════════
   SPIKEY V3 — Interior Pages Helper Script
   -------------------------------------------------------
   spikey.js ALWAYS loads before this file on every page
   and already initialises:
     • theme toggle       (#themeToggle)
     • nav burger/drawer  (#navBurger / #mobileMenu)
     • back-to-top        (#backTop)
     • .copyable elements
     • scroll reveal      (.reveal / .reveal-left / .reveal-right)
   This file must NOT re-initialise any of those.
   It only provides:
     • window.showToast  (alias to spikey.js's window.spkToast)
     • window._setupModal / window._openModal / window._closeModal
     • window.initContactForm
   ═══════════════════════════════════════════════════════ */
(function (global) {
  'use strict';

  var q  = function (s, c) { return (c || document).querySelector(s); };
  var ev = function (el, type, fn) { if (el) el.addEventListener(type, fn); };

  /* ── Toast alias (spikey.js exposes window.spkToast) ─ */
  global.showToast = function (msg, ms) {
    if (typeof global.spkToast === 'function') {
      global.spkToast(msg, ms);
    }
  };

  /* ── Modal helpers ─────────────────────────────────── */
  function openMo(bdId, moId) {
    var bd = q('#' + bdId), mo = q('#' + moId);
    if (!bd || !mo) return;
    bd.classList.add('open'); bd.setAttribute('aria-hidden', 'false');
    mo.classList.add('open'); mo.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    setTimeout(function () { var f = q('button,[tabindex]', mo); if (f) f.focus(); }, 80);
  }
  function closeMo(bdId, moId, lf) {
    var bd = q('#' + bdId), mo = q('#' + moId);
    if (!bd || !mo) return;
    bd.classList.remove('open'); bd.setAttribute('aria-hidden', 'true');
    mo.classList.remove('open'); mo.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lf) lf.focus();
  }

  global._openModal  = openMo;
  global._closeModal = closeMo;
  global._setupModal = function (bdId, moId, closeId) {
    var lf;
    function open()  { lf = document.activeElement; openMo(bdId, moId); }
    function close() { closeMo(bdId, moId, lf); }
    ev(q('#' + closeId), 'click', close);
    ev(q('#' + bdId),    'click', close);
    ev(document, 'keydown', function (e) {
      var mo = q('#' + moId);
      if (!mo || !mo.classList.contains('open')) return;
      if (e.key === 'Escape') {
        close();
        return;
      }
      if (e.key === 'Tab') {
        var focusable = Array.prototype.slice.call(mo.querySelectorAll(
          'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'
        )).filter(function (el) {
          return !el.hasAttribute('hidden') && el.getAttribute('aria-hidden') !== 'true';
        });
        if (!focusable.length) return;
        var first = focusable[0], last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
    return { open: open, close: close };
  };

  /* ── Contact form ──────────────────────────────────── */
  global.initContactForm = function (formId, successId) {
    var form = q('#' + formId), suc = q('#' + successId);
    if (!form) return;
    ev(form, 'submit', function (e) {
      e.preventDefault();
      var fd    = new FormData(form);
      var name  = (fd.get('name')    || '').trim();
      var email = (fd.get('email')   || '').trim();
      var type  = (fd.get('type')    || '');
      var brief = (fd.get('brief')   || fd.get('message') || '').trim();
      if (!name || !email || !type) {
        global.showToast('Please fill in all required fields.'); return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        global.showToast('Please enter a valid email address.'); return;
      }
      var btn = form.querySelector('[type=submit]');
      if (btn) { btn.disabled = true; btn.textContent = 'Sending\u2026'; }
      var sub  = encodeURIComponent('New enquiry \u2014 ' + type);
      var body = encodeURIComponent(
        'Hi SPIKEY!\n\nName: ' + name +
        '\nEmail: ' + email +
        '\nType: '  + type +
        '\n\nMessage:\n' + (brief || '(no message)')
      );
      window.location.href = 'mailto:official.spikey@gmail.com?subject=' + sub + '&body=' + body;
      if (suc) {
        form.style.display = 'none';
        suc.classList.add('show');
        suc.setAttribute('aria-hidden', 'false');
      }
    });
    var sc = q('#successReset');
    ev(sc, 'click', function () {
      if (suc) { suc.classList.remove('show'); suc.setAttribute('aria-hidden', 'true'); }
      form.style.display = '';
      form.reset();
      var btn = form.querySelector('[type=submit]');
      if (btn) { btn.disabled = false; btn.textContent = 'Send Message \u2197'; }
    });
  };

}(window));
