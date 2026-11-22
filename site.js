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
  document.addEventListener('play', event => {
    if (!(event.target instanceof HTMLMediaElement)) return;
    document.querySelectorAll('video,audio').forEach(media => { if(media !== event.target) media.pause(); });
  }, true);
})();
