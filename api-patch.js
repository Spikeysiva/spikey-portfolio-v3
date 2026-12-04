/**
 * SPIKEY Portfolio V3 — API Integration Patch
 * --------------------------------------------------
 * Include this script AFTER spikey.js / interior.js on any page
 * that has a contact form. It upgrades the mailto: fallback to
 * use the Express /api/contact endpoint instead.
 *
 * Usage: add  <script src="/api-patch.js"></script>
 * right before </body> on index.html and pages/contact.html
 *
 * The patch is non-destructive: if the fetch fails it falls
 * back to the original mailto: behaviour automatically.
 */
(function () {
  'use strict';

  /* ── Determine API base ──────────────────────────────── */
  // Works when served from localhost or any deployed domain
  var API_BASE = window.location.origin;

  /* ── Helper: show toast if spikey.js is loaded ───────── */
  function toast(msg) {
    if (typeof window.spkToast === 'function') window.spkToast(msg);
    else console.info('[api-patch]', msg);
  }

  /* ── Patch a form element ────────────────────────────── */
  function patchForm(form, successEl) {
    if (!form || form.dataset.apiPatched) return;
    form.dataset.apiPatched = 'true';

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      e.stopImmediatePropagation(); // prevent original handler

      var fd      = new FormData(form);
      var name    = (fd.get('name')    || '').trim();
      var email   = (fd.get('email')   || '').trim();
      var type    = fd.get('type')    || fd.get('service') || '';
      var brief   = (fd.get('brief')   || fd.get('message') || '').trim();

      /* Client-side validation */
      if (!name)  { toast('Please enter your name.');          return; }
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        toast('Please enter a valid email.');
        return;
      }
      if (!type)  { toast('Please select a project type.');    return; }
      if (!brief) { toast('Please enter a brief description.'); return; }

      var submitBtn = form.querySelector('[type="submit"]');
      var origText  = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = 'Sending…'; }

      fetch(API_BASE + '/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name, email: email, type: type, brief: brief }),
      })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = origText; }
          if (data.ok) {
            toast(data.message || 'Message sent!');
            form.reset();
            if (successEl) {
              form.style.display = 'none';
              successEl.classList.add('show');
              successEl.setAttribute('aria-hidden', 'false');
            }
          } else {
            toast(data.error || 'Something went wrong.');
          }
        })
        .catch(function (err) {
          console.warn('[api-patch] fetch failed, falling back to mailto', err);
          if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = origText; }
          /* Fall back to mailto */
          var subj = encodeURIComponent('New enquiry — ' + type);
          var body = encodeURIComponent(
            'Hi SPIKEY!\n\nName: '  + name  +
            '\nEmail: ' + email +
            '\nType: '  + type  +
            '\n\nBrief:\n' + brief
          );
          window.location.href = 'mailto:official.spikey@gmail.com?subject=' + subj + '&body=' + body;
        });
    }, true /* capture phase — fires before spikey.js handlers */ );
  }

  /* ── Patch index.html modal form ─────────────────────── */
  document.addEventListener('DOMContentLoaded', function () {
    patchForm(
      document.getElementById('contactForm'),
      document.getElementById('formSuccess')
    );
    /* Contact page standalone form */
    patchForm(
      document.getElementById('contactPageForm'),
      document.getElementById('cpSuccess')
    );
  });

})();
