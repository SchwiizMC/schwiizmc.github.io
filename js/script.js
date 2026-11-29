/* SchwiizMC — dezentes Einblenden beim Laden. Keine Abhängigkeiten. */
(() => {
  'use strict';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const targets = document.querySelectorAll('.hero, .scene, footer');
  targets.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(14px)';
    el.style.transition = 'opacity .6s ease, transform .6s ease';
    el.style.transitionDelay = (i * 0.12) + 's';
  });
  requestAnimationFrame(() => requestAnimationFrame(() => {
    targets.forEach(el => { el.style.opacity = ''; el.style.transform = ''; });
  }));
})();

(() => {
  const field = document.getElementById('server-ip');
  const button = document.getElementById('copy-ip');
  const status = document.getElementById('copy-status');
  button.hidden = false;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(field.value);
      status.textContent = 'Server-IP kopiert!';
    } catch {
      field.focus();
      field.select();
      status.textContent = 'Server-IP markiert. Bitte mit der Kopierfunktion deines Geräts kopieren.';
    }
  });
})();
