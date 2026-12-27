(() => {
  'use strict';
  // This file is intentionally loaded only by the eight public portfolio pages.
  if (/\/ishtardev(?:\/|$)/i.test(location.pathname)) return;
  const translations = {sr:window.SITE_SR || {}, ru:window.SITE_RU || {}};
  let dictionary = {};
  const reverse = new Map(Object.values(translations).flatMap(locale => Object.entries(locale).map(([en, value]) => [value, en])));
  const sourceNodes = new WeakMap();
  const sourceAttributes = new WeakMap();
  const publicPages = new Set(['index.html','games.html','digital-art.html','music.html','sound-tools.html','signals.html','ti-si-boja.html','going-my-way.html']);
  const ignored = 'script,style,noscript,svg,canvas,code,pre,[data-no-i18n]';
  const attributes = ['aria-label','alt','title','placeholder','content'];
  const terms = {photograph:'fotografija',screenshot:'snimak ekrana','catalogue page':'strana kataloga',Photograph:'Fotografija',Screenshot:'Snimak ekrana','Catalogue page':'Strana kataloga'};
  const ruTerms = {photograph:'фотография',screenshot:'скриншот','catalogue page':'страница каталога',Photograph:'Фотография',Screenshot:'Скриншот','Catalogue page':'Страница каталога'};
  let saved = 'en';
  try { saved = localStorage.getItem('artemyzen-language') || 'en'; } catch {}
  const requested = new URLSearchParams(location.search).get('lang');
  let language = ['en','sr','ru'].includes(requested) ? requested : ['sr','ru'].includes(saved) ? saved : 'en';

  function pattern(text, sr) {
    let match;
    if (sr && language === 'ru') {
      if ((match = text.match(/^(\d+) of (\d+)$/))) return `${match[1]} из ${match[2]}`;
      if ((match = text.match(/^Show (photograph|screenshot|catalogue page) (\d+)$/))) return `Показать: ${ruTerms[match[1]]} ${match[2]}`;
      if ((match = text.match(/^(Photograph|Screenshot|Catalogue page) (\d+) of (\d+)$/))) return `${ruTerms[match[1]]} ${match[2]} из ${match[3]}`;
      if ((match = text.match(/^Open (screenshot|catalogue page) (\d+) at full size$/))) return `Открыть в полном размере: ${ruTerms[match[1]]} ${match[2]}`;
      if ((match = text.match(/^TI SI BOJA exhibition catalogue, page (\d+)$/))) return `Каталог выставки TI SI BOJA, страница ${match[1]}`;
      if ((match = text.match(/^TI SI BOJA at Galerija FSU Plus — exhibition photograph (\d+)$/))) return `TI SI BOJA в Galerija FSU Plus — фотография выставки ${match[1]}`;
      if ((match = text.match(/^(.*) Steam capsule$/))) return `${match[1]} — обложка в Steam`;
      if ((match = text.match(/^(.*) cover$/))) return `${match[1]} — обложка`;
      if ((match = text.match(/^Watch (.*) trailer$/))) return `Смотреть трейлер: ${match[1]}`;
      if ((match = text.match(/^(.*) trailer$/))) return `Трейлер: ${match[1]}`;
      if ((match = text.match(/^(.*) logo$/))) return `Логотип: ${match[1]}`;
      if ((match = text.match(/^(Read Article|Watch Trailer|Russian version) — (.*) \(opens in a new tab\)$/))) return `${dictionary[match[1]]} — ${match[2]} (откроется в новой вкладке)`;
      if ((match = text.match(/^Review score: (.*)$/))) return `Оценка рецензии: ${match[1]}`;
      if ((match = text.match(/^Cost (.+)$/))) return `Цена ${match[1]}`;
      if ((match = text.match(/^(.+) level (\d+) of (\d+)$/))) return `${dictionary[match[1]] || match[1]} — уровень ${match[2]} из ${match[3]}`;
      if ((match = text.match(/^Auto wave every (.+)s\.$/))) return `Автоволна каждые ${match[1]} с.`;
      if ((match = text.match(/^Message (\d+):$/))) return `Сообщение ${match[1]}:`;
      return text;
    }
    if (sr) {
      if ((match = text.match(/^(\d+) of (\d+)$/))) return `${match[1]} od ${match[2]}`;
      if ((match = text.match(/^Show (photograph|screenshot|catalogue page) (\d+)$/))) return `Prikaži: ${terms[match[1]]} ${match[2]}`;
      if ((match = text.match(/^(Photograph|Screenshot|Catalogue page) (\d+) of (\d+)$/))) return `${terms[match[1]]} ${match[2]} od ${match[3]}`;
      if ((match = text.match(/^Open (screenshot|catalogue page) (\d+) at full size$/))) return `Otvori u punoj veličini: ${terms[match[1]]} ${match[2]}`;
      if ((match = text.match(/^TI SI BOJA exhibition catalogue, page (\d+)$/))) return `Katalog izložbe TI SI BOJA, strana ${match[1]}`;
      if ((match = text.match(/^TI SI BOJA at Galerija FSU Plus — exhibition photograph (\d+)$/))) return `TI SI BOJA u Galeriji FSU Plus — fotografija sa izložbe ${match[1]}`;
      if ((match = text.match(/^(.*) Steam capsule$/))) return `${match[1]} — naslovni vizual sa Steama`;
      if ((match = text.match(/^(.*) cover$/))) return `${match[1]} — omot`;
      if ((match = text.match(/^Watch (.*) trailer$/))) return `Pogledaj trejler: ${match[1]}`;
      if ((match = text.match(/^(.*) trailer$/))) return `Trejler: ${match[1]}`;
      if ((match = text.match(/^(.*) logo$/))) return `Logotip: ${match[1]}`;
      if ((match = text.match(/^(Read Article|Watch Trailer|Russian version) — (.*) \(opens in a new tab\)$/))) return `${dictionary[match[1]]} — ${match[2]} (otvara se u novoj kartici)`;
      if ((match = text.match(/^Review score: (.*)$/))) return `Ocena recenzije: ${match[1]}`;
      if ((match = text.match(/^Cost (.+)$/))) return `Cena ${match[1]}`;
      if ((match = text.match(/^(.+) level (\d+) of (\d+)$/))) return `${dictionary[match[1]] || match[1]} — nivo ${match[2]} od ${match[3]}`;
      if ((match = text.match(/^Auto wave every (.+)s\.$/))) return `Automatski talas na svakih ${match[1]} s.`;
      if ((match = text.match(/^Message (\d+):$/))) return `Poruka ${match[1]}:`;
    } else {
      if ((match = text.match(/^(\d+) od (\d+)$/))) return `${match[1]} of ${match[2]}`;
      if ((match = text.match(/^Cena (.+)$/))) return `Cost ${match[1]}`;
      if ((match = text.match(/^Poruka (\d+):$/))) return `Message ${match[1]}:`;
      if ((match = text.match(/^Automatski talas na svakih (.+) s\.$/))) return `Auto wave every ${match[1]}s.`;
    }
    return text;
  }
  function translate(value) {
    const text = String(value);
    const trimmed = text.trim();
    const source = reverse.get(trimmed) || trimmed;
    const result = language !== 'en' ? dictionary[source] || pattern(source, true) : pattern(source, false);
    return text.replace(trimmed, result);
  }
  function updateText(node) {
    if (!node.parentElement || node.parentElement.closest(ignored) || !node.data.trim()) return;
    const state = sourceNodes.get(node);
    const source = state && state.rendered === node.data ? state.source : node.data;
    const rendered = translate(source);
    sourceNodes.set(node, {source, rendered});
    if (node.data !== rendered) node.data = rendered;
  }
  function updateAttributes(element) {
    if (element.closest(ignored)) return;
    let states = sourceAttributes.get(element);
    if (!states) { states = {}; sourceAttributes.set(element, states); }
    attributes.forEach(attribute => {
      if (!element.hasAttribute(attribute)) return;
      // Never alter non-text metadata such as URLs, image paths or JSON-LD.
      if (attribute === 'content' && !element.matches('meta[name=description],meta[property="og:description"],meta[property="og:title"],meta[name="twitter:description"],meta[name="twitter:title"]')) return;
      const value = element.getAttribute(attribute);
      const state = states[attribute];
      const source = state && state.rendered === value ? state.source : value;
      const rendered = translate(source);
      states[attribute] = {source, rendered};
      if (value !== rendered) element.setAttribute(attribute, rendered);
    });
  }
  function walk(root) {
    if (root.nodeType === Node.TEXT_NODE) { updateText(root); return; }
    if (!(root instanceof Element) || root.closest(ignored)) return;
    updateAttributes(root);
    root.querySelectorAll('[aria-label],[alt],[title],[placeholder],meta[content]').forEach(updateAttributes);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) updateText(walker.currentNode);
  }
  function updateLinks() {
    document.querySelectorAll('a[href]').forEach(link => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#')) return;
      const url = new URL(href, location.href);
      if (url.origin !== location.origin || /\/ishtardev(?:\/|$)/i.test(url.pathname)) return;
      const filename = url.pathname.split('/').pop();
      if (!publicPages.has(filename)) return;
      if (language !== 'en') url.searchParams.set('lang', language);
      else url.searchParams.delete('lang');
      link.setAttribute('href', `${filename}${url.search}${url.hash}`);
    });
  }
  const switcher = document.createElement('nav');
  switcher.className = 'language-switcher';
  switcher.dataset.noI18n = '';
  switcher.setAttribute('aria-label', 'Language / Jezik / Язык');
  for (const [code, label, name] of [['en','EN','English'],['sr','SR','Srpski (latinica)'],['ru','RU','Русский']]) {
    const button = document.createElement('button');
    button.type = 'button'; button.textContent = label;
    button.lang = code === 'sr' ? 'sr-Latn' : code;
    button.setAttribute('aria-label', name);
    button.addEventListener('click', () => setLanguage(code));
    button.dataset.language = code;
    switcher.append(button);
  }
  document.querySelector('.header-inner')?.append(switcher);
  function setLanguage(code, initial = false) {
    language = code;
    dictionary = translations[code] || {};
    document.documentElement.lang = code === 'sr' ? 'sr-Latn' : code;
    switcher.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.language === code)));
    try { localStorage.setItem('artemyzen-language', code); } catch {}
    if (!initial || requested) {
      const url = new URL(location.href); url.searchParams.set('lang', code);
      history.replaceState(null, '', url);
    }
    walk(document.head); walk(document.body); updateLinks();
    window.dispatchEvent(new CustomEvent('site-language-change', {detail:{language:code}}));
  }
  window.siteI18n = {t:translate, get language(){return language;}, setLanguage};
  setLanguage(language, true);
  const observer = new MutationObserver(records => {
    records.forEach(record => {
      if (record.type === 'characterData') updateText(record.target);
      else if (record.type === 'attributes') updateAttributes(record.target);
      else record.addedNodes.forEach(walk);
    });
  });
  observer.observe(document.documentElement, {subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attributes});
})();
