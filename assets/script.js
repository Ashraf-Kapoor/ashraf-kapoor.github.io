(function () {
  'use strict';

  // --- Bar Council disclaimer (remembered per browser) ---
  var disclaimer = document.getElementById('disclaimer');
  var agreed = false;
  try { agreed = localStorage.getItem('disclaimerAccepted') === 'yes'; } catch (e) {}
  if (agreed) {
    disclaimer.classList.add('hidden');
  } else {
    document.body.classList.add('locked');
  }
  document.getElementById('agree-btn').addEventListener('click', function () {
    disclaimer.classList.add('hidden');
    document.body.classList.remove('locked');
    try { localStorage.setItem('disclaimerAccepted', 'yes'); } catch (e) {}
  });

  // --- Mobile navigation ---
  var toggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('nav');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  toggle.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  // --- Header style, back-to-top, active link on scroll ---
  var header = document.getElementById('header');
  var toTop = document.getElementById('to-top');
  var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]:not(.btn)'));
  var sections = links.map(function (l) { return document.querySelector(l.getAttribute('href')); });

  function onScroll() {
    var y = window.scrollY;
    header.classList.toggle('scrolled', y > 40);
    toTop.classList.toggle('show', y > 600);
    var current = 0;
    sections.forEach(function (s, i) { if (s && s.offsetTop - 120 <= y) current = i; });
    links.forEach(function (l, i) { l.classList.toggle('active', i === current); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // --- Reveal on scroll ---
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('visible'); });
  }

  // --- Contact form -> WhatsApp ---
  // Set your WhatsApp number here: country code + number, digits only (no +, spaces or dashes).
  // Example for an Indian number 98765 43210 -> '919876543210'
  var WHATSAPP_NUMBER = '919773929779';

  var form = document.getElementById('contact-form');
  var status = document.getElementById('form-status');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var valid = true;
    form.querySelectorAll('[required]').forEach(function (f) {
      var ok = f.type === 'checkbox' ? f.checked : f.checkValidity();
      f.classList.toggle('invalid', !ok);
      if (!ok) valid = false;
    });
    if (!valid) {
      status.textContent = 'Please complete all required fields correctly.';
      status.className = 'form__status err';
      return;
    }
    var d = form.elements;
    var text =
      '*New enquiry from website*\n\n' +
      '*Name:* ' + d.name.value.trim() + '\n' +
      '*Phone:* ' + d.phone.value.trim() + '\n' +
      '*Email:* ' + d.email.value.trim() + '\n' +
      '*Practice area:* ' + d.area.value + '\n\n' +
      '*Message:*\n' + d.message.value.trim();

    var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text);

    status.textContent = 'Opening WhatsApp… please tap Send in WhatsApp to submit your enquiry.';
    status.className = 'form__status ok';

    // Phones: same tab so the WhatsApp app opens. Desktop: new tab (WhatsApp Web).
    var isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (isMobile) {
      window.location.href = url;
    } else {
      var w = window.open(url, '_blank', 'noopener');
      if (!w) window.location.href = url;
    }
    form.reset();
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
