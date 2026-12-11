(() => {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll('[data-viewer]').forEach(root => {
    const slides = [...root.querySelectorAll('.viewer-slide')];
    const auto = root.hasAttribute('data-autoplay');
    const itemLabel = root.dataset.itemLabel || (auto ? 'photograph' : 'catalogue page');
    const thumbnailBase = root.dataset.thumbnailBase || 'assets/ti-si-boja/thumbnails';
    const previous = root.querySelector('[data-prev]');
    const next = root.querySelector('[data-next]');
    const play = root.querySelector('[data-play]');
    const counter = root.querySelector('[data-current]');
    const announcement = root.querySelector('.viewer-announcement');
    const stage = root.querySelector('.viewer-stage');
    let index = 0, paused = reducedMotion.matches, visible = false, hover = false, focused = false;
    let touch = null, explicitPlay = false, thumbnailStart = 0, transitionId = 0;
    const strip = document.createElement('div');
    strip.className = 'viewer-thumbnails';
    strip.innerHTML = '<button type="button" class="thumbnail-arrow" data-thumbs-prev aria-label="Previous six previews">←</button><div class="thumbnail-window"><div class="thumbnail-track"></div></div><button type="button" class="thumbnail-arrow" data-thumbs-next aria-label="Next six previews">→</button>';
    stage.after(strip);
    const thumbWindow = strip.querySelector('.thumbnail-window');
    const thumbTrack = strip.querySelector('.thumbnail-track');
    const thumbsPrevious = strip.querySelector('[data-thumbs-prev]');
    const thumbsNext = strip.querySelector('[data-thumbs-next]');
    const thumbnails = slides.map((slide, i) => {
      const original = slide.querySelector('img');
      const source = original.dataset.src || original.getAttribute('src');
      const name = auto ? source.split('/').pop().replace(/\.[^.]+$/, '') : 'catalogue-' + String(i + 1).padStart(2, '0');
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'viewer-thumbnail';
      button.setAttribute('aria-label', `Show ${itemLabel} ${i + 1}`);
      const image = document.createElement('img');
      image.src = `${thumbnailBase}/${name}.webp`;
      image.alt = '';
      // All thumbnail files together are small; avoid blank previews in clipped strips.
      image.loading = 'eager';
      image.decoding = 'async';
      const number = document.createElement('span');
      number.textContent = String(i + 1).padStart(2, '0');
      button.append(image, number);
      button.addEventListener('click', () => show(i, true));
      thumbTrack.append(button);
      return button;
    });
    function moveThumbnails(start, immediate = false) {
      thumbnailStart = Math.max(0, Math.min(slides.length - 6, start));
      thumbWindow.scrollTo({left: thumbnails[thumbnailStart].offsetLeft, behavior: immediate || reducedMotion.matches ? 'instant' : 'smooth'});
      thumbsPrevious.disabled = thumbnailStart === 0;
      thumbsNext.disabled = thumbnailStart >= slides.length - 6;
    }
    thumbsPrevious.addEventListener('click', () => moveThumbnails(thumbnailStart - 6));
    thumbsNext.addEventListener('click', () => moveThumbnails(thumbnailStart + 6));
    new ResizeObserver(() => moveThumbnails(thumbnailStart, true)).observe(thumbWindow);
    const load = slide => {
      const img = slide.querySelector('img');
      // Only selected slides are requested, but their load must not depend on lazy heuristics.
      img.loading = 'eager';
      if (img.dataset.src && !img.getAttribute('src')) img.src = img.dataset.src;
    };
    function updatePlayback() {
      root.dataset.playing = String(auto && !paused && visible && (explicitPlay || (!hover && !focused)) && !document.hidden);
      if (play) {
        play.textContent = paused ? 'Play' : 'Pause';
        play.setAttribute('aria-label', paused ? 'Start automatic slideshow' : 'Pause automatic slideshow');
      }
    }
    function show(target, manual = false) {
      const previousIndex = index;
      index = auto ? (target + slides.length) % slides.length : Math.max(0, Math.min(slides.length - 1, target));
      const currentTransition = ++transitionId;
      stage.querySelectorAll('.viewer-ghost').forEach(ghost => ghost.remove());
      let ghost;
      if (previousIndex !== index && !reducedMotion.matches) {
        ghost = slides[previousIndex].cloneNode(true);
        ghost.hidden = false;
        ghost.classList.add('viewer-ghost');
        ghost.setAttribute('aria-hidden', 'true');
        ghost.inert = true;
        stage.append(ghost);
      }
      slides.forEach((slide, i) => { slide.hidden = i !== index; });
      load(slides[index]);
      if (ghost) {
        const selected = slides[index];
        selected.querySelector('img').decode().catch(() => {}).then(() => {
          if (currentTransition !== transitionId) return;
          selected.animate([{opacity:0.25, transform:'scale(1.008)'},{opacity:1, transform:'scale(1)'}], {duration:420, easing:'cubic-bezier(.2,.65,.25,1)'});
          ghost.animate([{opacity:1},{opacity:0}], {duration:420, easing:'ease-out'}).finished.catch(() => {}).then(() => ghost.remove());
        });
      }
      counter.textContent = String(index + 1).padStart(2, '0');
      root.dataset.index = String(index);
      thumbnails.forEach((thumb, i) => {
        if (i === index) thumb.setAttribute('aria-current', 'true');
        else thumb.removeAttribute('aria-current');
      });
      if (index < thumbnailStart || index >= thumbnailStart + 6) moveThumbnails(Math.floor(index / 6) * 6);
      if (!auto) {
        previous.disabled = index === 0;
        next.disabled = index === slides.length - 1;
      }
      if (manual) {
        paused = true;
        explicitPlay = false;
        const label = auto ? itemLabel[0].toUpperCase() + itemLabel.slice(1) : 'Page';
        announcement.textContent = `${label} ${index + 1} of ${slides.length}`;
      }
      updatePlayback();
    }
    previous.addEventListener('click', () => show(index - 1, true));
    next.addEventListener('click', () => show(index + 1, true));
    play?.addEventListener('click', () => { paused = !paused; explicitPlay = !paused; updatePlayback(); });
    root.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      show(event.key === 'Home' ? 0 : event.key === 'End' ? slides.length - 1 : index + (event.key === 'ArrowRight' ? 1 : -1), true);
    });
    root.addEventListener('touchstart', event => {
      const p = event.changedTouches[0]; touch = {x:p.clientX, y:p.clientY};
    }, {passive:true});
    root.addEventListener('touchend', event => {
      if (!touch) return;
      const p = event.changedTouches[0], dx = p.clientX - touch.x, dy = p.clientY - touch.y;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) show(index + (dx < 0 ? 1 : -1), true);
      touch = null;
    }, {passive:true});
    root.addEventListener('mouseenter', () => { hover = true; explicitPlay = false; updatePlayback(); });
    root.addEventListener('mouseleave', () => { hover = false; updatePlayback(); });
    root.addEventListener('focusin', () => { focused = true; explicitPlay = false; updatePlayback(); });
    root.addEventListener('focusout', event => { focused = root.contains(event.relatedTarget); updatePlayback(); });
    document.addEventListener('visibilitychange', updatePlayback);
    reducedMotion.addEventListener('change', () => { if (reducedMotion.matches) paused = true; updatePlayback(); });
    const expand = root.querySelector('[data-fullscreen]');
    expand.addEventListener('click', async () => {
      try {
        if (document.fullscreenElement === root) await document.exitFullscreen();
        else await root.requestFullscreen();
      } catch {
        announcement.textContent = 'Full screen is unavailable. Open the image to view it at full size.';
      }
    });
    document.addEventListener('fullscreenchange', () => {
      const full = document.fullscreenElement === root;
      expand.textContent = full ? 'Exit full screen ⤢' : 'Full screen ⤢';
      expand.setAttribute('aria-label', full ? 'Exit full screen' : 'View full screen');
    });
    new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      updatePlayback();
    }, {threshold:0.2}).observe(root);
    if (auto) setInterval(() => { if (root.dataset.playing === 'true') show(index + 1); }, 5000);
    show(0);
  });
})();
