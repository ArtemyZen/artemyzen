(() => {
  const grid = document.getElementById('case-press-grid');
  if (!grid || !Array.isArray(window.GOING_MY_WAY_PRESS)) return;
  const fragment = document.createDocumentFragment();
  const externalLink = (label, url, outlet) => {
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = label;
    link.setAttribute('aria-label', `${label} — ${outlet} (opens in a new tab)`);
    const arrow = document.createElement('span');
    arrow.textContent = ' ↗';
    arrow.setAttribute('aria-hidden', 'true');
    link.append(arrow);
    return link;
  };
  window.GOING_MY_WAY_PRESS.forEach(item => {
    const article = document.createElement('article');
    article.className = 'case-press-card';
    const brand = document.createElement('div');
    brand.className = 'case-press-brand';
    const image = document.createElement('img');
    image.src = `assets/going-my-way/press/${item.logo}`;
    image.alt = `${item.outlet} logo`;
    image.loading = 'lazy';
    image.decoding = 'async';
    image.width = 180;
    image.height = 48;
    if (item.solidLogo) image.className = 'case-press-solid-logo';
    if (item.preserveContrast) image.className = 'case-press-contrast-logo';
    brand.append(image);
    const title = document.createElement('h3');
    title.textContent = item.outlet;
    const meta = document.createElement('p');
    meta.className = 'case-press-type';
    meta.textContent = item.type;
    if (item.score) {
      const score = document.createElement('span');
      score.className = 'case-press-score';
      score.textContent = item.score;
      score.setAttribute('aria-label', `Review score: ${item.score}`);
      meta.append(score);
    }
    const description = document.createElement('p');
    description.className = 'case-press-description';
    description.textContent = item.description;
    const links = document.createElement('div');
    links.className = 'case-press-links';
    links.append(externalLink(item.trailer ? 'Watch Trailer' : 'Read Article', item.url, item.outlet));
    (item.translations || []).forEach(version => links.append(externalLink(version.label, version.url, item.outlet)));
    article.append(brand, title, meta, description, links);
    fragment.append(article);
  });
  grid.append(fragment);
})();
