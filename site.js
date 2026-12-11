(() => {
  // Preserve links to sections from the previous one-page version.
  const legacy = {games:'games.html',installations:'digital-art.html',audio:'sound-tools.html#audio',tools:'sound-tools.html#tools','personal-music':'music.html','signal-game':'signals.html'};
  function routeLegacy() {
    if (!document.body.classList.contains('home-page')) return;
    const target = legacy[location.hash.slice(1)];
    if (target) location.replace(target);
  }
  routeLegacy();
  window.addEventListener('hashchange', routeLegacy);
  document.querySelectorAll('.email-copy').forEach(button => {
    button.addEventListener('click', async () => {
      const email = atob('aGVsbG9AYXR0YXFsYWIuY29t');
      const section = button.closest('.art-enquiry');
      const status = section.querySelector('.email-status');
      try {
        await navigator.clipboard.writeText(email);
        status.textContent = 'Email copied to clipboard.';
        button.textContent = 'Email copied ✓';
      } catch {
        let input = section.querySelector('.email-fallback');
        if (!input) {
          input = document.createElement('input');
          input.className = 'email-fallback';
          input.type = 'text';
          input.readOnly = true;
          input.setAttribute('aria-label', 'Email address to copy');
          button.after(input);
        }
        input.value = email;
        input.focus();
        input.select();
        status.textContent = 'Select and copy the email address above.';
      }
    });
  });
  document.addEventListener('play', event => {
    if (!(event.target instanceof HTMLMediaElement)) return;
    document.querySelectorAll('video,audio').forEach(media => { if(media !== event.target) media.pause(); });
  }, true);
})();
