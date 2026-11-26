const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');
toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('is-open');
  toggle?.setAttribute('aria-expanded', 'false');
}));

const checksumButton = document.querySelector('#copy-checksum');
if (checksumButton && navigator.clipboard) {
  checksumButton.hidden = false;
  checksumButton.addEventListener('click', async () => {
    const status = document.querySelector('#copy-status');
    try {
      await navigator.clipboard.writeText(document.querySelector('#beta-checksum').textContent);
      status.textContent = 'Checksum copied.';
    } catch {
      status.textContent = 'Copy unavailable. Select and copy the checksum manually.';
    }
  });
}
