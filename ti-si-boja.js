(() => {
  const status = document.querySelector('[data-exhibition-status]');
  if (status) {
    const calendar = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Belgrade', year: 'numeric', month: '2-digit', day: '2-digit'
    });
    const updateStatus = () => {
      const parts = Object.fromEntries(calendar.formatToParts(new Date()).map(part => [part.type, part.value]));
      const today = `${parts.year}-${parts.month}-${parts.day}`;
      // The final exhibition day is inclusive. Opening time is not gallery opening hours.
      const state = today < '2026-12-09' ? 'upcoming' : today <= '2026-12-18' ? 'current' : 'past';
      status.dataset.state = state;
      status.textContent = {upcoming:'Upcoming exhibition', current:'Currently on view', past:'Past exhibition'}[state];
    };
    updateStatus();
    setInterval(updateStatus, 60000);
    window.addEventListener('pageshow', updateStatus);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) updateStatus(); });
  }

  // Set the template's data attributes once the dedicated visitor-interaction film is ready.
  const template = document.getElementById('visitor-interaction-film');
  if (template?.dataset.videoSrc && template.dataset.videoPoster) {
    const content = template.content.cloneNode(true);
    const video = content.querySelector('video');
    video.src = template.dataset.videoSrc;
    video.poster = template.dataset.videoPoster;
    template.before(content);
    template.remove();
  }
})();
