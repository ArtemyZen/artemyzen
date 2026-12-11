(() => {
  // Add only real, cleared project files. Empty lists intentionally render no placeholders.
  // Music entries: { title, src, description? }
  // Development entries: { type: 'image' or 'video', src, alt?, caption?, poster? }
  const materials = { music: [], development: [] };

  const tracks = document.getElementById('case-music-tracks');
  materials.music.filter(track => track.src && track.title).forEach(track => {
    const article = document.createElement('article');
    article.className = 'case-track';
    const title = document.createElement('h3');
    title.textContent = track.title;
    const audio = document.createElement('audio');
    audio.controls = true;
    audio.preload = 'none';
    audio.src = track.src;
    audio.setAttribute('aria-label', track.title);
    article.append(title);
    if (track.description) {
      const description = document.createElement('p');
      description.textContent = track.description;
      article.append(description);
    }
    article.append(audio);
    tracks.append(article);
    tracks.hidden = false;
  });

  const process = document.getElementById('case-process');
  const mediaList = process.querySelector('.case-process-media');
  materials.development.filter(item => item.src).forEach(item => {
    const figure = document.createElement('figure');
    if (item.type === 'video') {
      const video = document.createElement('video');
      video.controls = true;
      video.playsInline = true;
      video.preload = 'none';
      video.src = item.src;
      if (item.poster) video.poster = item.poster;
      video.setAttribute('aria-label', item.alt || item.caption || 'Development video');
      figure.append(video);
    } else {
      const link = document.createElement('a');
      link.href = item.src;
      link.target = '_blank';
      link.rel = 'noopener';
      const image = document.createElement('img');
      image.src = item.src;
      image.alt = item.alt || item.caption || 'Going My Way? development material';
      image.loading = 'lazy';
      image.decoding = 'async';
      link.append(image);
      figure.append(link);
    }
    if (item.caption) {
      const caption = document.createElement('figcaption');
      caption.textContent = item.caption;
      figure.append(caption);
    }
    mediaList.append(figure);
    process.hidden = false;
  });
})();
