import './style.css';
import './performance.css';
import { initEditions, drawEdition, resizeEdition, cancelEdition, readSetting, saveSetting, updateChrome } from './editions.js';
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { gsap } from 'gsap';
import { planetVertex, planetFragment, starVertex, starFragment } from './shaders.js';
import { fetchPortfolio, pageContent as localPageContent } from './api.js';
import { printFor } from './prints.js';

const $ = (s, c = document) => c.querySelector(s);
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));
const safeHref = value => {
  const candidate = String(value || '');
  if (candidate.startsWith('#') || candidate.startsWith('mailto:') || (candidate.startsWith('/') && !candidate.startsWith('//'))) return candidate;
  try { return new URL(candidate).protocol === 'https:' ? candidate : '#'; } catch { return '#'; }
};
const isMobile = matchMedia('(max-width:860px)').matches;
// 触控输入与画质档位分开判断。横屏 iPad 保持原来的粒子数和 DPR。
const nativeScroll = matchMedia('(pointer: coarse)').matches ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const useCursor = !isMobile && (!nativeScroll || matchMedia('(any-pointer: fine)').matches);
document.documentElement.classList.toggle('native-scroll', nativeScroll);
document.documentElement.classList.toggle('system-cursor', !useCursor);
const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
const isPreview = new URLSearchParams(location.search).has('preview');
const renderDpr = Math.min(devicePixelRatio, isMobile ? 1.25 : 1.75);
const clamp01 = value => (value < 0 ? 0 : value > 1 ? 1 : value);
const smooth01 = value => value * value * (3 - 2 * value);

/* =================================================================
   1. Inject content from the local admin-managed API
================================================================= */
function renderHeroTitle(container, lines) {
  if (!container) return;
  container.replaceChildren();
  (Array.isArray(lines) ? lines : []).filter(Boolean).forEach((line, index, all) => {
    const outer = document.createElement('span');
    outer.className = 'line reveal-text';
    outer.style.setProperty('--delay', `${0.18 + index * 0.08}s`);
    const inner = document.createElement('span');
    if (index === all.length - 1) {
      const emphasis = document.createElement('em');
      emphasis.textContent = line;
      inner.appendChild(emphasis);
    } else {
      inner.textContent = line;
    }
    outer.appendChild(inner);
    container.appendChild(outer);
  });
}

function renderInlineLines(container, lines) {
  if (!container) return;
  container.replaceChildren();
  const clean = (Array.isArray(lines) ? lines : []).filter(Boolean);
  clean.forEach((line, index) => {
    if (index) container.appendChild(document.createElement('br'));
    if (index === clean.length - 1) {
      const emphasis = document.createElement('em');
      emphasis.textContent = line;
      container.appendChild(emphasis);
    } else {
      container.appendChild(document.createTextNode(line));
    }
  });
}

function setContentText(selector, value) {
  const element = $(selector);
  if (element) element.textContent = value ?? '';
}

function renderStats(stats) {
  const list = $('#aboutStats');
  if (!list) return;
  list.replaceChildren();
  (Array.isArray(stats) ? stats : []).forEach(stat => {
    const item = document.createElement('li');
    const value = document.createElement('strong');
    const label = document.createElement('span');
    value.textContent = stat.value || '';
    label.textContent = stat.label || '';
    item.append(value, label);
    list.appendChild(item);
  });
}

function renderContactTitle(lines) {
  const first = $('#contactTitleLine1');
  const second = $('#contactTitleLine2');
  if (first) first.textContent = lines?.[0] || '';
  if (second) {
    second.replaceChildren(document.createTextNode(lines?.[1] || ''));
    const arrow = document.createElement('i');
    arrow.textContent = ' →';
    second.appendChild(arrow);
  }
}

/* ---- Section rail (right-side chapter progress) ---- */
const railState = { items: [], sections: [], activeId: '' };
function buildSectionRail(navLinks) {
  const list = $('#railList');
  if (!list) return;
  const links = (Array.isArray(navLinks) ? navLinks : []).filter(link => {
    const href = String(link.href || '');
    return href.startsWith('#') && document.querySelector(href);
  });
  list.replaceChildren();
  links.forEach(link => {
    const item = document.createElement('li');
    item.className = 'rail__item';
    item.dataset.target = link.href;
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.target = link.href;
    button.dataset.label = link.label || '';
    button.dataset.index = link.index || '';
    button.setAttribute('aria-label', `Go to ${link.label}`);
    const name = document.createElement('span');
    name.className = 'rail__name';
    name.textContent = link.label;
    const dot = document.createElement('i');
    dot.className = 'rail__dot';
    button.append(name, dot);
    item.appendChild(button);
    list.appendChild(item);
  });
  const total = $('.rail__count span');
  if (total) total.textContent = `/ ${String(links.length).padStart(2, '0')}`;
}
function cacheRail() {
  railState.progress = $('#scrollProgressBar');
  railState.fill = $('#railFill');
  railState.current = $('#railCurrent');
  railState.sections = [...document.querySelectorAll('[data-bg-section]')].map(el => ({
    id: el.id,
    top: el.getBoundingClientRect().top + sc.current
  }));
  railState.items = [...document.querySelectorAll('#railList .rail__item')];
  railState.activeId = '';
}
function updateScrollUI(p) {
  if (updateScrollUI.lastPos !== null && Math.abs(sc.current - updateScrollUI.lastPos) < 0.01) return;
  updateScrollUI.lastPos = sc.current;
  const { progress, fill, current } = railState;
  if (progress) progress.style.transform = `scaleX(${p.toFixed(4)})`;
  if (fill) fill.style.transform = `scaleY(${p.toFixed(4)})`;
  const scrolled = sc.current > 48;
  if (scrolled !== updateScrollUI.scrolled) {
    updateScrollUI.scrolled = scrolled;
    document.body.classList.toggle('is-scrolled', scrolled);
  }
  const pastHero = sc.current > sc.vh * 1.1;
  if (pastHero !== updateScrollUI.pastHero) {
    updateScrollUI.pastHero = pastHero;
    document.body.classList.toggle('is-past-hero', pastHero);
  }
  const probe = sc.current + sc.vh * 0.4;
  let active = railState.sections[0]?.id || '';
  for (const section of railState.sections) {
    if (section.top <= probe) active = section.id;
  }
  if (active !== railState.activeId) {
    railState.activeId = active;
    railState.items.forEach(item => {
      item.classList.toggle('is-active', item.dataset.target === `#${active}`);
    });
    const index = railState.items.findIndex(item => item.dataset.target === `#${active}`);
    if (current) current.textContent = String(index >= 0 ? index + 1 : 1).padStart(2, '0');
  }
}
updateScrollUI.lastPos = null;

const scrambleGlyphs = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
let loaderBrandChars = [];
function renderLoaderBrand(brand) {
  const container = $('#loaderBrand');
  if (!container) return;
  container.replaceChildren();
  let letterRank = 0;
  loaderBrandChars = Array.from(String(brand || 'MAGNETO')).map((char, index) => {
    const el = document.createElement('span');
    const isSpace = /\s/.test(char);
    el.className = `loader__brand-char${isSpace ? ' is-space is-revealed' : ''}`;
    el.textContent = isSpace ? char : scrambleGlyphs[(index * 7) % scrambleGlyphs.length];
    container.appendChild(el);
    return { actual: char, el, rank: isSpace ? -1 : letterRank++ };
  });
  const mark = document.createElement('span');
  mark.className = 'loader__brand-mark';
  mark.textContent = '®';
  container.appendChild(mark);
}
function updateLoaderBrand(progress) {
  const letters = loaderBrandChars.filter(char => char.rank >= 0);
  const revealed = Math.min(letters.length, progress > 0
    ? Math.max(1, Math.floor((progress / 100) * letters.length + 0.0001))
    : 0);
  loaderBrandChars.forEach(char => {
    if (char.rank < 0) return;
    const isRevealed = char.rank < revealed || progress >= 100;
    char.el.classList.toggle('is-revealed', isRevealed);
    char.el.textContent = isRevealed
      ? char.actual
      : scrambleGlyphs[Math.floor(Math.random() * scrambleGlyphs.length)];
  });
}

async function injectContent() {
  const { siteConfig, pageContent, navLinks, socials, projects, portfolio } = await fetchPortfolio();
  const copy = pageContent || localPageContent;
  renderLoaderBrand(siteConfig.brand);

  setContentText('#heroAvailability', copy.hero.availability);
  setContentText('#authorName', siteConfig.name);
  setContentText('#authorRole', siteConfig.role);
  renderHeroTitle($('#heroTitle'), copy.hero.titleLines);
  setContentText('#heroDescription', copy.hero.description);
  setContentText('#heroMeta1', copy.hero.meta?.[0]);
  setContentText('#heroMeta2', copy.hero.meta?.[1]);
  setContentText('#heroLocation', siteConfig.location);
  setContentText('#heroRole', siteConfig.role);
  setContentText('#aboutIndex', copy.about.index);
  renderInlineLines($('#aboutTitleText'), copy.about.titleLines);
  setContentText('#aboutLead', copy.about.lead);
  setContentText('#aboutBody', copy.about.body);
  renderStats(copy.about.stats);
  setContentText('#workIndex', copy.work.index);
  setContentText('#workTitle', copy.work.title);
  setContentText('#portfolioIndex', copy.portfolioSection.index);
  renderInlineLines($('#portfolioTitleText'), copy.portfolioSection.titleLines);
  setContentText('#portfolioLead', copy.portfolioSection.lead);
  setContentText('#contactIndex', copy.contact.index);
  setContentText('#contactPre', copy.contact.pre);
  renderContactTitle(copy.contact.titleLines);
  setContentText('#footerBuiltWith', copy.footer.builtWith);
  $('#localTime')?.setAttribute('data-time-zone', copy.footer.timeZone);
  $('#heroTime')?.setAttribute('data-time-zone', copy.footer.timeZone);

  const logo = $('#logo');
  if (logo) {
    logo.replaceChildren(document.createTextNode(siteConfig.brand));
    const mark = document.createElement('em');
    mark.textContent = '®';
    logo.appendChild(mark);
  }
  $('#footerName').textContent = `© ${siteConfig.year} ${siteConfig.name}`;
  $('#footerLoc').textContent = siteConfig.location;
  setContentText('#contactEmail', siteConfig.email);
  setContentText('#footerWordmark', siteConfig.brand);

  const mail = $('#contactMail');
  mail.href = `mailto:${siteConfig.email}`;

  // Menu navigation
  $('#openStyles .menu__nav-index').textContent = String(navLinks.length + 1).padStart(2, '0');
  $('#menuNav').insertAdjacentHTML('afterbegin', navLinks.map(l => {
    const href = safeHref(l.href);
    const scrollAttr = href.startsWith('#') ? ' data-scroll' : '';
    const label = escapeHtml(l.label);
    return `<a href="${escapeHtml(href)}"${scrollAttr} data-link data-nav-label="${label}" data-nav-index="${escapeHtml(l.index)}">
      <span class="menu__nav-index">${escapeHtml(l.index)}</span>
      <span class="menu__label" data-label="${label}"><span class="menu__label-base">${label}</span></span>
    </a>`;
  }).join(''));

  // Social links
  const socialHtml = socials.map(s => `<a href="${escapeHtml(safeHref(s.href))}" target="_blank" rel="noopener noreferrer" data-link>${escapeHtml(s.label)}</a>`).join('');
  $('#menuSocials').innerHTML = socialHtml;
  $('#contactSocials').innerHTML = socialHtml;

  // Selected work
  $('#workList').innerHTML = projects.map((p, i) =>
    `<a class="work-row row-reveal" href="#" data-link data-cursor="Open" style="--delay:${(0.04 + i * 0.055).toFixed(2)}s" data-grad="${escapeHtml(p.gradient)}" data-idx="${escapeHtml(p.idx)}" data-title="${escapeHtml(p.title)}" data-cat="${escapeHtml(p.cat)}" data-year="${escapeHtml(p.year)}" data-desc="${escapeHtml(p.desc)}">
      <span class="work-row__idx">${escapeHtml(p.idx)}</span>
      <span class="work-row__title">${escapeHtml(p.title)}</span>
      <span class="work-row__cat">${escapeHtml(p.cat)}</span>
      <span class="work-row__year">${escapeHtml(p.year)}</span>
      <span class="work-row__arrow" aria-hidden="true">↗</span>
    </a>`).join('');
  setContentText('#workCount', String(projects.length).padStart(2, '0'));
  document.querySelectorAll('#workList .work-row').forEach((row, i) => {
    row.style.setProperty('--plate', printFor(i));
    row.style.setProperty('--g', row.dataset.grad);
  });

  // Personal portfolio list
  const portfolioList = $('#portfolioList');
  if (portfolioList) {
    portfolioList.innerHTML = portfolio.map((p, i) =>
      `<a class="folio-row row-reveal" href="#" data-link data-cursor="View" data-folio="${i}"
        style="--g:${escapeHtml(p.gradient)};--delay:${(0.04 + i * 0.055).toFixed(2)}s"
        data-title="${escapeHtml(p.title)}" data-role="${escapeHtml(p.role)}" data-year="${escapeHtml(p.year)}"
        data-img="${escapeHtml(safeHref(p.images?.[0] || ''))}" data-grad="${escapeHtml(p.gradient)}">
        <span class="folio-row__idx">${escapeHtml(p.idx)}</span>
        <span class="folio-row__main">
          <span class="folio-row__title">${escapeHtml(p.title)}</span>
          <span class="folio-row__stack">${p.stack.map(s => `<i>${escapeHtml(s)}</i>`).join('')}</span>
        </span>
        <span class="folio-row__role">${escapeHtml(p.role)}</span>
        <span class="folio-row__year">${escapeHtml(p.year)}</span>
        <span class="folio-row__arrow" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="8 7 17 7 17 16"/></svg>
        </span>
        <span class="folio-row__desc"><span>${escapeHtml(p.desc)}</span></span>
      </a>`).join('');
    initFolioModal(portfolioList, portfolio);
  }

  buildSectionRail(navLinks);
}

/* =================================================================
   1b. 个人作品集弹窗
================================================================= */
function initFolioModal(list, portfolio) {
  const modal = $('#folioModal');
  if (!modal) return;
  const panel = $('#folioModalPanel');
  const overlay = $('#folioModalOverlay');
  const closeBtn = $('#folioModalClose');
  const body = $('#folioModalBody');
  const hero = $('#folioModalHero');
  const track = $('#folioCarouselTrack');
  const dots = $('#folioCarouselDots');
  const prevBtn = $('#folioCarouselPrev');
  const nextBtn = $('#folioCarouselNext');
  const gallerySection = $('#folioModalGallery');
  const galleryGrid = $('#folioModalGalleryGrid');
  const titleEl = $('#folioModalTitle');
  let lastTrigger = null;
  let shownTimer = null;
  let currentIndex = -1;

  /* ---- 标题按词拆分：每个词从遮罩下方升起（重触发时重建） ---- */
  const renderTitle = (text) => {
    if (!titleEl) return;
    titleEl.replaceChildren();
    const words = String(text || '').trim().split(/\s+/).filter(Boolean);
    words.forEach((word, index) => {
      const wrap = document.createElement('span');
      wrap.className = 'folio-word';
      const inner = document.createElement('span');
      inner.className = 'folio-word__in';
      inner.style.setProperty('--i', index);
      inner.textContent = word;
      wrap.appendChild(inner);
      titleEl.appendChild(wrap);
      if (index < words.length - 1) titleEl.appendChild(document.createTextNode(' '));
    });
  };

  /* ---- 图片轮播状态 ---- */
  const carousel = { count: 0, index: 0, timer: null };
  const goTo = (i, user) => {
    if (!carousel.count) return;
    carousel.index = (i + carousel.count) % carousel.count;
    track.querySelectorAll('.folio-carousel__slide').forEach((slide, k) =>
      slide.classList.toggle('is-active', k === carousel.index));
    dots.querySelectorAll('.folio-carousel__dot').forEach((d, k) =>
      d.classList.toggle('active', k === carousel.index));
    if (user) restartAuto();
  };
  const next = (user) => goTo(carousel.index + 1, user);
  const prev = (user) => goTo(carousel.index - 1, user);
  const stopAuto = () => { if (carousel.timer) { clearInterval(carousel.timer); carousel.timer = null; } };
  const restartAuto = () => {
    stopAuto();
    if (carousel.count > 1) carousel.timer = setInterval(() => next(false), 5200);
  };
  const buildCarousel = (images) => {
    stopAuto();
    carousel.index = 0;
    carousel.count = images ? images.length : 0;
    if (!carousel.count) { hero.classList.remove('has-images'); track.innerHTML = ''; dots.innerHTML = ''; return; }
    hero.classList.add('has-images');
    track.innerHTML = images.map((src, k) =>
      `<div class="folio-carousel__slide${k === 0 ? ' is-active' : ''}"><img src="${escapeHtml(safeHref(src))}" alt="" loading="lazy" /></div>`).join('');
    track.querySelectorAll('img').forEach(image => {
      image.addEventListener('error', () => image.classList.add('is-broken'), { once: true });
    });
    dots.innerHTML = images.map((_, k) =>
      `<button class="folio-carousel__dot${k === 0 ? ' active' : ''}" data-i="${k}" data-link aria-label="Go to image ${k + 1}"></button>`).join('');
    restartAuto();
  };

  /* ---- Gallery content comes from the admin-managed content document. ---- */
  const buildGallery = portfolioItem => {
    if (!gallerySection || !galleryGrid) return;
    galleryGrid.replaceChildren();
    const gallery = Array.isArray(portfolioItem?.gallery) ? portfolioItem.gallery : [];
    if (!gallery.length && Number.isInteger(portfolioItem?._index)) {
      const tpl = document.querySelector(`template[data-gallery="${portfolioItem._index}"]`);
      if (tpl?.content.querySelector('.folio-figure')) galleryGrid.appendChild(tpl.content.cloneNode(true));
    } else {
      gallery.forEach(item => {
        const src = safeHref(item.src);
        if (src === '#') return;
        const figure = document.createElement('figure');
        figure.className = `folio-figure${item.type === 'video' ? ' folio-figure--video' : ''}`;
        if (item.type === 'video') {
          const video = document.createElement('div');
          video.className = 'folio-video';
          const frame = document.createElement('iframe');
          frame.src = src;
          frame.title = item.alt || portfolioItem.title || 'Project video';
          frame.loading = 'lazy';
          frame.setAttribute('allowfullscreen', 'true');
          frame.setAttribute('referrerpolicy', 'no-referrer');
          video.appendChild(frame);
          figure.appendChild(video);
        } else {
          const image = document.createElement('img');
          image.src = src;
          image.alt = item.alt || portfolioItem.title || 'Project image';
          image.loading = 'lazy';
          figure.appendChild(image);
        }
        const caption = document.createElement('figcaption');
        caption.textContent = item.caption || '';
        figure.appendChild(caption);
        galleryGrid.appendChild(figure);
      });
    }
    gallerySection.style.display = galleryGrid.children.length ? '' : 'none';
  };

  const fill = (p) => {
    const index = Number.isInteger(p._index) ? p._index : portfolio.findIndex(entry => entry.id === p.id);
    currentIndex = index;
    const countEl = $('#folioModalCount');
    if (countEl) {
      countEl.textContent = index >= 0
        ? `${String(index + 1).padStart(2, '0')} / ${String(portfolio.length).padStart(2, '0')}`
        : '';
    }
    $('#folioModalIdx').textContent = p.idx;
    renderTitle(p.title);
    $('#folioModalCat').textContent = p.role;
    $('#folioModalHeroMark').textContent = p.title;
    $('#folioModalOverview').textContent = p.overview || p.desc;
    $('#folioModalStack').innerHTML = p.stack.map(s => `<i>${escapeHtml(s)}</i>`).join('');
    $('#folioModalHighlights').innerHTML = (p.highlights || []).map(h => `<li>${escapeHtml(h)}</li>`).join('');
    // 渐变主色：注入到媒体底板
    hero.style.setProperty('--g', p.gradient);
    panel.style.setProperty('--g', p.gradient);
    // 上一项 / 下一项标题
    const navPrev = $('#folioNavPrevTitle'), navNext = $('#folioNavNextTitle');
    if (index >= 0 && portfolio.length) {
      if (navPrev) navPrev.textContent = portfolio[(index - 1 + portfolio.length) % portfolio.length].title;
      if (navNext) navNext.textContent = portfolio[(index + 1) % portfolio.length].title;
    }
    // 图片轮播（无图时回退渐变 + 水印）
    buildCarousel(p.images);
    // 图文画廊（内容来自 index.html 中对应序号的 <template data-gallery="i">）
    buildGallery(p);
    // 设置外链
    const visit = $('#folioModalVisit'), source = $('#folioModalSource');
    if (p.live) { visit.href = safeHref(p.live); visit.style.display = ''; } else visit.style.display = 'none';
    if (p.source) { source.href = safeHref(p.source); source.style.display = ''; } else source.style.display = 'none';
  };

  const showProject = (index) => {
    if (!portfolio.length) return;
    const nextIndex = (index + portfolio.length) % portfolio.length;
    body.removeAttribute('data-shown');
    clearTimeout(shownTimer);
    shownTimer = setTimeout(() => {
      fill({ ...portfolio[nextIndex], _index: nextIndex });
      body.scrollTop = 0;
      void body.offsetWidth;
      requestAnimationFrame(() => body.setAttribute('data-shown', ''));
    }, reduce ? 0 : 220);
  };

  const open = (p, trigger) => {
    lastTrigger = trigger || null;
    modal.classList.remove('closing');
    fill(p);
    body.scrollTop = 0;
    body.removeAttribute('data-shown');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('modal-lock');
    // 触发内容错落渐入（等面板进场后）
    clearTimeout(shownTimer);
    shownTimer = setTimeout(() => body.setAttribute('data-shown', ''), reduce ? 0 : 170);
  };

  const close = () => {
    if (!modal.classList.contains('open') || modal.classList.contains('closing')) return;
    // 进入关闭动画：先播放退出过渡，结束后再真正隐藏
    modal.classList.add('closing');
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.documentElement.classList.remove('modal-lock');
    body.removeAttribute('data-shown');
    stopAuto();

    const panelEl = panel;
    let done = false;
    const finalize = () => {
      if (done) return;
      done = true;
      panelEl.removeEventListener('transitionend', onEnd);
      modal.classList.remove('closing');
      // 动画结束后清空轮播/画廊，避免视频在后台继续播放
      buildCarousel(null);
      if (galleryGrid) galleryGrid.innerHTML = '';
      if (lastTrigger) { try { lastTrigger.focus({ preventScroll: true }); } catch (_) {} }
    };
    const onEnd = (e) => { if (e.target === panelEl && e.propertyName === 'transform') finalize(); };
    panelEl.addEventListener('transitionend', onEnd);
    // 兜底：若过渡事件未触发（如 reduced-motion），定时结束
    setTimeout(finalize, 780);
  };

  list.querySelectorAll('.folio-row').forEach(row => {
    row.addEventListener('click', e => {
      e.preventDefault();
      const i = +row.dataset.folio;
      if (Number.isInteger(i) && portfolio[i]) open({ ...portfolio[i], _index: i }, row);
    });
  });

  overlay.addEventListener('click', close);
  closeBtn.addEventListener('click', close);
  addEventListener('keydown', e => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') prev(true);
    else if (e.key === 'ArrowRight') next(true);
  });

  // 轮播控制：左右按钮 + 指示点 + 鼠标悬停暂停自动播放
  prevBtn.addEventListener('click', e => { e.stopPropagation(); prev(true); });
  nextBtn.addEventListener('click', e => { e.stopPropagation(); next(true); });
  $('#folioModalPrev')?.addEventListener('click', () => { if (currentIndex >= 0) showProject(currentIndex - 1); });
  $('#folioModalNext')?.addEventListener('click', () => { if (currentIndex >= 0) showProject(currentIndex + 1); });
  dots.addEventListener('click', e => {
    const dot = e.target.closest('.folio-carousel__dot');
    if (dot) { e.stopPropagation(); goTo(+dot.dataset.i, true); }
  });
  hero.addEventListener('mouseenter', stopAuto);
  hero.addEventListener('mouseleave', () => { if (modal.classList.contains('open')) restartAuto(); });

  // 锁定背景滚动：弹窗打开时，滚轮/触摸只作用于弹窗内容，不驱动页面平滑滚动
  const blockScroll = e => {
    if (!modal.classList.contains('open')) return;
    if (!body.contains(e.target)) { e.preventDefault(); return; }
    // 在弹窗内容到达边界时也阻止冒泡到页面
    const atTop = body.scrollTop <= 0;
    const atBottom = body.scrollTop + body.clientHeight >= body.scrollHeight - 1;
    if ((atTop && e.deltaY < 0) || (atBottom && e.deltaY > 0)) e.preventDefault();
  };
  addEventListener('wheel', blockScroll, { passive: false });
  addEventListener('touchmove', e => {
    if (modal.classList.contains('open') && !body.contains(e.target)) e.preventDefault();
  }, { passive: false });

  // 暴露给外部（如需）
  modal._close = close;
}


/* =================================================================
   2. WebGL —— 粒子行星 + 行星环 + 星空 + Bloom
================================================================= */
let renderer, scene, camera, composer, bloom;
let dayBackdrop = null;
const groups = {};
const mats = [];
const colorMats = [];   // 行星 / 行星环材质（受颜色/亮度/饱和度调节）
let starMat = null;     // 星空材质
let planetPoints = null, ringPoints = null;
// 白天多面体（含网格 + 发光棱线），不可交互
let polyhedron = null, polyMesh = null, polyEdges = null, polyLight = null, polyAmbient = null;
const pointer = { x: 0, y: 0 };
// 鼠标↔行星 邻近交互（屏幕空间，平滑跟随）
const interact = { px: 0, py: 0, strength: 0 };
const _planetWorld = new THREE.Vector3();
let elapsed = 0;

// 多面体拖拽旋转（左键按住拖动跟随鼠标，松手后高级阻尼惯性滑行）
const polyDrag = {
  active: false,                       // 是否正在拖拽
  hover: false,                        // 鼠标是否悬停在多面体上
  raycaster: new THREE.Raycaster(),
  ndc: new THREE.Vector2(),
  lastX: 0, lastY: 0,                  // 上一帧鼠标像素坐标
  velX: 0, velY: 0,                    // 角速度（弧度/帧）：velY 绕世界Y，velX 绕世界X
  _q: new THREE.Quaternion(),
  _ax: new THREE.Vector3(1, 0, 0),
  _ay: new THREE.Vector3(0, 1, 0)
};
const POLY_DAMP = 0.95;                // 惯性阻尼系数（每帧）——越接近 1 滑行越久

// 可调参数（控制面板绑定）
const BASE_COUNT = {
  planet: isMobile ? 9000 : 22000,
  rings:  isMobile ? 6000 : 14000
};
// 基准视觉参数
const params = {
  density: 0.45,       // 粒子密度倍率
  brightness: 0.76,    // 行星亮度
  saturation: 1.35,    // 色彩饱和度
  hue: 0.05,           // 色相偏移 0~1
  starBrightness: 0.22,// 星空亮度
  bloom: 0.55,         // 辉光强度
  spin: 0.05,          // 自转速度
  pointerPull: 0.08,   // 鼠标牵引强度
  // 鼠标拖尾
  trailLength: 16,     // 拖尾节点数（越多越长）
  trailWidth: 6,       // 拖尾起始粗细
  trailGlow: 10,       // 拖尾辉光半径
  trailHue: 210,       // 拖尾色相（0~360）
  trailFade: 0.7       // 拖尾消散速度（0 慢 ~ 1 快）
};

// 白天多面体（替换小行星）的可调参数
const polyParams = {
  hue: 24,             // 主色相（0~360）—— 白昼主题默认暖铜色
  metal: 0.72,         // 金属度
  rough: 0.16,         // 粗糙度
  size: 1.2,           // 整体缩放
  detail: 1,           // 细分等级（0=二十面体, 越大越接近球，rebuild）
  edges: 0.55,         // 棱线发光强度（0~1）
  spin: 0.18           // 多面体自转速度倍率
};

function fibonacciSphere(count, radius) {
  const pos = new Float32Array(count * 3);
  const phi = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const t = phi * i;
    const rr = radius * (0.96 + Math.random() * 0.06); // 体积模糊
    pos[i * 3] = Math.cos(t) * r * rr;
    pos[i * 3 + 1] = y * rr;
    pos[i * 3 + 2] = Math.sin(t) * r * rr;
  }
  return pos;
}

function buildPlanet() {
  const COUNT = Math.max(1000, Math.round(BASE_COUNT.planet * params.density));
  const radius = 1.0;
  const pos = fibonacciSphere(COUNT, radius);
  const colors = new Float32Array(COUNT * 3);
  const scales = new Float32Array(COUNT);
  const rand = new Float32Array(COUNT);

  const cLow = new THREE.Color('#4728c9');   // 极区（略提亮，避免加法混合下看起来像黑洞）
  const cHigh = new THREE.Color('#4ed6ff');  // 青（赤道）
  const cHot = new THREE.Color('#ffe1b8');   // 高光点（暖白）

  for (let i = 0; i < COUNT; i++) {
    const y = pos[i * 3 + 1];
    const lat = (y / radius + 1) / 2;
    const c = cLow.clone().lerp(cHigh, Math.pow(lat, 0.8));
    if (Math.random() > 0.955) c.lerp(cHot, 0.55); // 随机高光
    colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
    scales[i] = 0.4 + Math.random() * 1.1;
    rand[i] = Math.random();
  }
  return makePoints(pos, colors, scales, rand, planetUniforms(28, 0.18, 1.2, 1));
}

function buildRings() {
  const COUNT = Math.max(800, Math.round(BASE_COUNT.rings * params.density));
  const bands = [[1.32, 1.55], [1.62, 1.95], [2.02, 2.28]]; // 带状 + 间隙
  const pos = new Float32Array(COUNT * 3);
  const colors = new Float32Array(COUNT * 3);
  const scales = new Float32Array(COUNT);
  const rand = new Float32Array(COUNT);
  const cIce = new THREE.Color('#c4ecff');
  const cWhite = new THREE.Color('#ffffff');
  const cVio = new THREE.Color('#ffb07a');

  for (let i = 0; i < COUNT; i++) {
    const b = bands[Math.floor(Math.random() * bands.length)];
    const r = b[0] + Math.random() * (b[1] - b[0]);
    const a = Math.random() * Math.PI * 2;
    pos[i * 3] = Math.cos(a) * r;
    pos[i * 3 + 1] = (Math.random() - 0.5) * 0.04;
    pos[i * 3 + 2] = Math.sin(a) * r;
    const c = cIce.clone().lerp(Math.random() > 0.5 ? cWhite : cVio, Math.random() * 0.5);
    colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
    scales[i] = 0.3 + Math.random() * 0.8;
    rand[i] = Math.random();
  }
  return makePoints(pos, colors, scales, rand, planetUniforms(20, 0.04, 2.0));
}

function buildStars() {
  const COUNT = isMobile ? 1200 : 2600;
  const pos = new Float32Array(COUNT * 3);
  const scales = new Float32Array(COUNT);
  const rand = new Float32Array(COUNT);
  for (let i = 0; i < COUNT; i++) {
    const r = 9 + Math.random() * 18;
    const a = Math.random() * Math.PI * 2;
    const b = Math.acos(2 * Math.random() - 1);
    pos[i * 3] = r * Math.sin(b) * Math.cos(a);
    pos[i * 3 + 1] = r * Math.cos(b);
    pos[i * 3 + 2] = r * Math.sin(b) * Math.sin(a);
    scales[i] = 0.4 + Math.random() * 1.4;
    rand[i] = Math.random();
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
  geo.setAttribute('aRandom', new THREE.BufferAttribute(rand, 1));
  const mat = new THREE.ShaderMaterial({
    vertexShader: starVertex,
    fragmentShader: starFragment,
    uniforms: {
      uTime:       { value: 0 },
      uSize:       { value: 14 },
      uPixelRatio: { value: renderDpr },
      uTheme:      { value: 0 },
      uReveal:     { value: 1 },
      uBrightness: { value: params.starBrightness }
    },
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: THREE.CustomBlending,
    blendEquation: THREE.AddEquation,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneFactor
  });
  mats.push(mat);
  starMat = mat;
  return new THREE.Points(geo, mat);
}

function planetUniforms(size, amp = 0.18, freq = 1.2, faceCull = 0) {
  return {
    uTime: { value: 0 }, uSize: { value: size }, uScale: { value: 1 },
    uPixelRatio: { value: renderDpr },
    uNoiseAmp: { value: amp }, uNoiseFreq: { value: freq }, uTheme: { value: 0 },
    uFaceCull: { value: faceCull },
    uFade: { value: 1 },
    uBrightness: { value: params.brightness },
    uSaturation: { value: params.saturation },
    uHue: { value: params.hue },
    uPointer: { value: new THREE.Vector2(0, 0) },
    uPointerStrength: { value: 0 },
    uPointerRadius: { value: 0.42 },
    uPointerPull: { value: params.pointerPull },
    uAspect: { value: innerWidth / innerHeight }
  };
}

function makePoints(pos, colors, scales, rand, uniforms) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aColor', new THREE.BufferAttribute(colors, 3));
  geo.setAttribute('aScale', new THREE.BufferAttribute(scales, 1));
  geo.setAttribute('aRandom', new THREE.BufferAttribute(rand, 1));
  const mat = new THREE.ShaderMaterial({
    vertexShader: planetVertex,
    fragmentShader: planetFragment,
    uniforms,
    transparent: true,
    depthWrite: false,
    depthTest: true,
    blending: THREE.CustomBlending,
    blendEquation: THREE.AddEquation,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneFactor
  });
  mats.push(mat);
  colorMats.push(mat);
  return new THREE.Points(geo, mat);
}

/* ---------------- 白天多面体（彩色多面球体 + 发光棱线） ---------------- */
function buildPolyhedron() {
  const group = new THREE.Group();
  const detail = Math.max(0, Math.round(polyParams.detail));
  const geo = new THREE.IcosahedronGeometry(1, detail);

  // 主体：带金属感的彩色多面体
  const baseColor = new THREE.Color().setHSL(polyParams.hue / 360, 0.7, 0.55);
  const mat = new THREE.MeshPhysicalMaterial({
    color: baseColor,
    metalness: polyParams.metal,
    roughness: polyParams.rough,
    flatShading: true,
    clearcoat: 1,
    clearcoatRoughness: 0.14,
    iridescence: 0.55,
    iridescenceIOR: 1.3,
    envMapIntensity: 1.25,
    transparent: true,
    opacity: 0
  });
  polyMesh = new THREE.Mesh(geo, mat);

  // 发光棱线，强化"多面体"轮廓
  const edgeColor = new THREE.Color().setHSL(((polyParams.hue + 30) % 360) / 360, 0.9, 0.7);
  const edgeMat = new THREE.LineBasicMaterial({ color: edgeColor, transparent: true, opacity: 0 });
  polyEdges = new THREE.LineSegments(new THREE.EdgesGeometry(geo), edgeMat);

  group.add(polyMesh, polyEdges);
  group.scale.setScalar(polyParams.size);

  // 随多面体附带的点光源，让面与面产生层次（仅作用于该 mesh 区域）
  polyLight = new THREE.PointLight(0xffffff, 0, 12);
  polyLight.position.set(2.4, 2.0, 3.0);

  return group;
}

// 把 polyParams 应用到现有多面体材质
function applyPolyParams() {
  if (!polyMesh) return;
  polyMesh.material.color.setHSL(polyParams.hue / 360, 0.68, 0.56);
  polyMesh.material.metalness = polyParams.metal;
  polyMesh.material.roughness = polyParams.rough;
  polyEdges.material.color.setHSL(((polyParams.hue + 28) % 360) / 360, 0.9, 0.7);
  if (polyhedron) polyhedron.scale.setScalar(polyParams.size);
}

/* Studio environment for the daytime chrome solid — a small procedural
   equirect map keeps the light theme reflective without network requests. */
function createStudioEnvironment() {
  try {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    const base = ctx.createLinearGradient(0, 0, 0, 256);
    base.addColorStop(0, '#fff8ee');
    base.addColorStop(0.38, '#f0c39b');
    base.addColorStop(0.58, '#7b4a34');
    base.addColorStop(1, '#090a1c');
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, 512, 256);
    const sun = ctx.createRadialGradient(365, 76, 4, 365, 76, 118);
    sun.addColorStop(0, 'rgba(255,255,255,.98)');
    sun.addColorStop(0.32, 'rgba(255,196,138,.7)');
    sun.addColorStop(1, 'rgba(255,190,130,0)');
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, 512, 256);
    const cool = ctx.createRadialGradient(90, 206, 4, 90, 206, 150);
    cool.addColorStop(0, 'rgba(112,142,255,.55)');
    cool.addColorStop(1, 'rgba(112,142,255,0)');
    ctx.fillStyle = cool;
    ctx.fillRect(0, 0, 512, 256);
    const texture = new THREE.CanvasTexture(canvas);
    texture.mapping = THREE.EquirectangularReflectionMapping;
    texture.colorSpace = THREE.SRGBColorSpace;
    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    scene.environment = pmrem.fromEquirectangular(texture).texture;
    texture.dispose();
    pmrem.dispose();
  } catch (error) {
    console.warn('[env] studio map skipped:', error.message);
  }
}

// 细分等级变化需重建几何体
function rebuildPolyhedron() {
  if (!polyMesh) return;
  const detail = Math.max(0, Math.round(polyParams.detail));
  const geo = new THREE.IcosahedronGeometry(1, detail);
  polyMesh.geometry.dispose();
  polyMesh.geometry = geo;
  polyEdges.geometry.dispose();
  polyEdges.geometry = new THREE.EdgesGeometry(geo);
  applyPolyParams();
}

/* 全天候背景：白昼是缓慢流动的等高线纸本（灵感来自 React Bits Topography），
   夜间（uTheme=0）输出纯黑，不影响高级黑首页。 */
const dayBackdropFragment = /* glsl */`
  varying vec2 vUv;
  uniform float uTime;
  uniform float uTheme;
  uniform float uAspect;
  uniform vec2 uPointer;
  uniform vec3 uDark;
  uniform vec3 uPaperLow;
  uniform vec3 uPaperHigh;
  uniform vec3 uInk;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 345.45));
    p += dot(p, p + 34.345);
    return fract(p.x * p.y);
  }
  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.55;
    for (int i = 0; i < 3; i++) {
      v += a * vnoise(p);
      p = mat2(1.6, 1.2, -1.2, 1.6) * p + 17.1;
      a *= 0.5;
    }
    return v;
  }
  float relief(vec2 p, float t) {
    vec2 w = vec2(fbm(p + vec2(t * 0.11, 0.0)), fbm(p + vec2(5.2, 1.3) - vec2(0.0, t * 0.09)));
    return fbm(p * 1.35 + w * 1.45 + vec2(t * 0.035, -t * 0.028));
  }

  void main() {
    vec2 uv = vUv;
    vec2 p = (uv - 0.5) * vec2(uAspect, 1.0);
    p += uPointer * vec2(-0.045, 0.035);
    float t = uTime * 1.05;

    // 主等高线地形
    vec2 q = p * 2.15 + vec2(0.35, -0.2);
    float h = relief(q, t);
    float levels = 15.0;
    float c = h * levels;
    float minorD = abs(fract(c + 0.5) - 0.5);
    float minor = 1.0 - smoothstep(0.0, 0.012, minorD);

    // 每 4 级的主等高线
    float majorD = abs(fract(c * 0.25 + 0.5) - 0.5);
    float major = 1.0 - smoothstep(0.0, 0.004, majorD);

    // 更细的次级纹理，增加纵深
    float h2 = relief(q * 2.4 + vec2(3.1, -1.7), t * 0.75);
    float fineD = abs(fract(h2 * 23.0 + 0.5) - 0.5);
    float fine = 1.0 - smoothstep(0.0, 0.02, fineD);

    // 纸面随地势产生极轻的明暗
    vec3 col = mix(uPaperLow, uPaperHigh, smoothstep(0.2, 0.85, h));
    col *= 1.0 - 0.03 * smoothstep(0.35, 0.8, h2);

    col = mix(col, uInk, minor * 0.14);
    col = mix(col, uInk, fine * 0.055);
    col = mix(col, uInk, major * 0.26);

    // 极轻的斜向光带缓慢扫过
    float beam = smoothstep(0.6, 1.0, 0.5 + 0.5 * sin((uv.x * 1.2 - uv.y * 0.7) * 1.6 - t * 0.32));
    col += vec3(1.0) * beam * 0.02;

    // 纸面边缘轻微压暗
    col *= 1.0 - 0.045 * smoothstep(0.45, 1.0, length((uv - 0.5) * vec2(1.08, 1.3)));

    gl_FragColor = vec4(mix(uDark, col, uTheme), 1.0);
  }
`;

function initDayBackdrop() {
  const material = new THREE.ShaderMaterial({
    vertexShader: /* glsl */`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 1.0, 1.0);
      }
    `,
    fragmentShader: dayBackdropFragment,
    uniforms: {
      uTime:  { value: 0 },
      uTheme: { value: 0 },
      uAspect: { value: innerWidth / innerHeight },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uDark:  { value: new THREE.Color('#000104') },
      uPaperLow:  { value: new THREE.Color('#e5e1d9') },
      uPaperHigh: { value: new THREE.Color('#f2efea') },
      uInk:  { value: new THREE.Color('#5e5a52') }
    },
    depthTest: false,
    depthWrite: false,
    transparent: false
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  mesh.frustumCulled = false;
  mesh.renderOrder = -1000;
  scene.add(mesh);
  dayBackdrop = mesh;
}

function initThree() {
  const canvas = $('#webgl');
  // 3D 深度测试只发生在 RenderPass 的离屏缓冲；屏幕只接收最终的输出。
  renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, depth: false });
  renderer.setDrawingBufferSize(innerWidth, innerHeight, renderDpr);
  canvas.style.width = innerWidth + 'px';
  canvas.style.height = innerHeight + 'px';
  renderer.setClearColor('#000104', 1);
  renderer.toneMapping = THREE.NoToneMapping;

  scene = new THREE.Scene();
  initDayBackdrop();
  createStudioEnvironment();
  camera = new THREE.PerspectiveCamera(45, innerWidth / innerHeight, 0.1, 100);
  camera.position.set(0, 0, 4.8);

  // 层级：universe → drift(滚动位移) → tilt(固定倾角) → spin(自转)
  groups.universe = new THREE.Group();
  groups.drift = new THREE.Group();
  groups.tilt = new THREE.Group();
  groups.spin = new THREE.Group();
  groups.tilt.rotation.z = 0.42;          // 类土星倾角
  groups.tilt.rotation.x = 0.15;
  planetPoints = buildPlanet();
  ringPoints = buildRings();
  groups.spin.add(planetPoints, ringPoints);
  // 白天多面体：放在 spin 组里，与小行星同位置、同步自转，但不可交互
  polyhedron = buildPolyhedron();
  groups.spin.add(polyhedron);
  groups.tilt.add(groups.spin);
  groups.drift.add(groups.tilt);
  groups.universe.add(groups.drift);
  scene.add(groups.universe);

  // 多面体的灯光：点光源跟随相机侧前方 + 柔和环境光（强度由主题淡入淡出）
  if (polyLight) scene.add(polyLight);
  polyAmbient = new THREE.AmbientLight(0xbfd0ff, 0);
  scene.add(polyAmbient);

  groups.stars = buildStars();
  scene.add(groups.stars);

  // 后期：辉光
  composer = new EffectComposer(renderer);
  // scene.background 在绑定 HDR 目标后按线性色彩清屏，和夜间着色器的 uDark 完全一致。
  scene.background = dayBackdrop.material.uniforms.uDark.value;
  const scenePass = new RenderPass(scene, camera);
  scenePass.clear = false; // 纯色背景已触发清屏
  composer.addPass(scenePass);
  bloom = new UnrealBloomPass(
    new THREE.Vector2(innerWidth, innerHeight),
    params.bloom, // strength
    0.2,          // radius：收紧辉光，避免整屏泛白
    0.7           // ★ threshold：只让高亮核心发光，背景保持纯黑
  );
  // 辉光各级只绘制全屏三角形，不分配无用的深度缓冲。保留原分辨率及全部采样层。
  for (const target of [bloom.renderTargetBright, ...bloom.renderTargetsHorizontal, ...bloom.renderTargetsVertical]) {
    target.depthBuffer = false;
  }
  composer.addPass(bloom);
  const output = new OutputPass();
  // OutputPass 直接写到屏幕，前两个 pass 均在 readBuffer 上完成，无需每帧交换两张 HDR 纹理。
  output.needsSwap = false;
  composer.addPass(output);
  // 预热所有材质/着色器，避免昼夜切换时首次渲染隐藏对象触发编译卡顿
  if (renderer && typeof renderer.compile === 'function') {
    renderer.compile(scene, camera);
  }
}

// 滚动关键帧（行星随滚动漂移 / 缩放）
const KEYS = [
  { x: 1.5, y: 0.05, z: 0.0, s: 1.05 },
  { x: -1.7, y: -0.15, z: -0.6, s: 0.85 },
  { x: 1.6, y: 0.25, z: -0.9, s: 0.78 },
  { x: 0.0, y: 0.0, z: 0.3, s: 1.2 }
];
function planetState(p) {
  const seg = p * (KEYS.length - 1);
  const i = Math.min(Math.floor(seg), KEYS.length - 2);
  const f = seg - i, a = KEYS[i], b = KEYS[i + 1];
  // smoothstep 缓动：在每个关键帧处速度趋近 0，转折更柔和、不生硬
  const e = f * f * (3 - 2 * f);
  const lerp = (m, n) => m + (n - m) * e;
  return { x: lerp(a.x, b.x), y: lerp(a.y, b.y), z: lerp(a.z, b.z), s: lerp(a.s, b.s) };
}

/* =================================================================
   3. 惯性平滑滚动 + 进场揭示
================================================================= */
const sc = { current: 0, target: 0, max: 0, vh: innerHeight, vw: innerWidth, dirty: true };
let scrollContent, revealItems = [], revealActive = false;
let revealDone = false;
const sectionFx = { items: [] };
const navFx = { busy: false, tween: null, tweening: false };
const dayPointer = { x: 0, y: 0 };
const portfolioFx = {
  head: null, list: null, headTop: 0, listTop: 0,
  headLive: false, listLive: false,
  enterStart: 0, enterEnd: 1, lastP: -1, opened: false, done: false
};

let celestialFade = 1;

// 背景过渡：滚到 About（"Where design meets real-time"）前盖住小行星
const bgFx = { stage: null, scene: null, about: null, hero: null, start: 0, end: 0, p: -1 };
// 极光背景鼠标视差（平滑跟随，单位 px）
const auroraParallax = { x: 0, y: 0 };

// 极光色团随机游走：每个色团有独立坐标与目标，到达后重新随机下一目标，永不重复
const auroraBlobs = [];
function initAuroraBlobs() {
  if (auroraBlobs.length) return;
  if (!bgFx.scene) return;
  const nodes = bgFx.scene.querySelectorAll('.aurora__blob');
  const cfg = [ //黑幕背景光团移动速度等参数
    { amp: 14, sp: 0.0045 },  // b1 紫
    { amp: 16, sp: 0.005 },  // b2 青
    { amp: 18, sp: 0.003 },  // b3 粉
    { amp: 12, sp: 0.004 },  // b4 绿
  ];
  nodes.forEach((el, i) => {
    const c = cfg[i % cfg.length];
    auroraBlobs.push({
      el,
      x: 0, y: 0, s: 1,
      tx: randAmp(c.amp), ty: randAmp(c.amp), ts: 0.85 + Math.random() * 0.5,
      sp: c.sp,
      amp: c.amp,
    });
  });
}
function randAmp(a) { return (Math.random() * 2 - 1) * a; }
function tickAuroraBlobs() {
  if (!auroraBlobs.length) return;
  for (const b of auroraBlobs) {
    // 缓动靠近目标
    b.x += (b.tx - b.x) * b.sp;
    b.y += (b.ty - b.y) * b.sp;
    b.s += (b.ts - b.s) * b.sp * 0.7;
    // 到达后生成新目标（保证有位移，避免原地停顿）
    if (Math.hypot(b.tx - b.x, b.ty - b.y) < 0.6) {
      b.tx = randAmp(b.amp);
      b.ty = randAmp(b.amp);
      b.ts = 0.85 + Math.random() * 0.5;
    }
    b.el.style.transform =
      `translate(${b.x.toFixed(2)}vmax, ${b.y.toFixed(2)}vmax) scale(${b.s.toFixed(3)})`;
  }
}

function setBodyHeight() {
  const h = scrollContent.offsetHeight;
  sc.vh = innerHeight;
  sc.vw = innerWidth;
  sc.height = h;
  sc.max = Math.max(h - sc.vh, 1);
  sc.dirty = true;
  if (nativeScroll) {
    // 刷新恢复、横竖屏切换及 Safari 地址栏变化后，以真实文档位置为准。
    sc.current = sc.target = window.scrollY;
  } else if (document.body.style.height !== h + 'px') {
    document.body.style.height = h + 'px';
  }
  if (!sc.observing) {
    sc.observing = true;
    if ('ResizeObserver' in window) {
      const observer = new ResizeObserver(() => {
        if (scrollContent.offsetHeight !== sc.height) onResize();
      });
      observer.observe(scrollContent);
    }
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        for (const {target, isIntersecting} of entries) target.classList.toggle('is-offscreen', !isIntersecting);
      }, { rootMargin: '80px' });
      scrollContent.querySelectorAll('.hero, .ticker').forEach(el => observer.observe(el));
    }
  }
}
function cacheBgTransition() {
  bgFx.stage = bgFx.stage || $('#bgStage');
  bgFx.scene = bgFx.scene || $('#bgScene');
  bgFx.about = bgFx.about || $('#about');
  bgFx.hero = bgFx.hero || $('#home');
  if (!bgFx.about) return;
  // About 区顶部在文档中的滚动位置
  const aboutTop = bgFx.about.getBoundingClientRect().top + sc.current;
  // 在接近 About 时才开始过渡（Hero 区内滚动卡片保持满显，避免顶部/微滚状态不一致）
  bgFx.start = aboutTop - sc.vh * 0.55;
  bgFx.end = aboutTop - sc.vh * 0.05;
}
function cacheReveals() {
  revealItems = [...document.querySelectorAll('.reveal,.reveal-text,.row-reveal')].map(el => {
    const r = el.getBoundingClientRect();
    return { el, top: r.top + sc.current, shown: el.classList.contains('is-visible') };
  });
  revealDone = revealItems.every(it => it.shown);
}
function checkReveals() {
  if (!revealActive || revealDone) return;
  const trigger = sc.current + sc.vh * 0.86;
  let allShown = true;
  for (const it of revealItems) {
    if (!it.shown && it.top < trigger) { it.el.classList.add('is-visible'); it.shown = true; }
    if (!it.shown) allShown = false;
  }
  if (allShown) revealDone = true;
}

function setCanvasOpacity(value) {
  if (!renderer || bgFx.opacity === value) return;
  bgFx.opacity = value;
  renderer.domElement.style.opacity = value;
}

// 背景过渡进度：基于平滑滚动位置映射 0~1，写入 CSS 变量驱动遮罩
function updateBgTransition() {
  if (!bgFx.stage) return;
  // 昼→夜：配色还在延后切换时，WebGL 画布保持不透明，用正在变暗的背景承接扫光
  if (!lightMode && palettePending) {
    setCanvasOpacity('1');
    return;
  }
  // 白昼：等高线画布始终可见，不再用幕布覆盖；同时保留完整 Hero 内容
  if (lightMode) {
    if (bgFx.p !== -2) {
      bgFx.p = -2;
      if (bgFx.hero) {
        bgFx.hero.style.opacity = '';
        bgFx.hero.style.pointerEvents = '';
      }
    }
    // 昼夜切换时画布随主题进度淡入，避免旧场景突然盖到白昼纸面上
    const o = Math.min(1, Math.max(0.02, themeProxy.t));
    setCanvasOpacity(o.toFixed(3));
    return;
  }
  const span = Math.max(bgFx.end - bgFx.start, 1);
  let p = (sc.current - bgFx.start) / span;
  p = Math.max(0, Math.min(1, p));
  // smootherstep 缓动，转场更丝滑（首尾速度为 0）
  const e = p * p * p * (p * (p * 6 - 15) + 10);
  // 入夜过渡期间（.bg-stage 正在淡入覆盖画布），保持暗色 WebGL 画布不透明，
  // 避免在滚到正文区切黑夜时短暂露出正在过渡中的亮色 body 背景导致整屏闪白
  const holdDarkCanvas = themeProxy.t > 0.01;
  const targetCanvasOp = holdDarkCanvas ? 1 : (1 - e * 0.96);
  if (Math.abs(e - bgFx.p) > 0.0005 || (e !== bgFx.p && (e === 0 || e === 1 || bgFx.p === 1)) ||
      Math.abs(targetCanvasOp - (bgFx.canvasOp ?? -1)) > 0.001) {
    bgFx.p = e;
    bgFx.canvasOp = targetCanvasOp;
    bgFx.stage.style.setProperty('--p', e.toFixed(4));
    // 覆盖时让小行星画布与暗角随之淡出，避免边缘穿帮
    setCanvasOpacity(targetCanvasOp.toFixed(3));
    // Hero 内容（含磨砂玻璃卡片）随幕布升起一起被盖住淡出，不再浮在遮罩之上
    if (bgFx.hero) {
      const f = Math.max(0, 1 - e * 1.25);
      bgFx.hero.style.opacity = f.toFixed(3);
      bgFx.hero.style.pointerEvents = e > 0.6 ? 'none' : '';
    }
  }
}

/* ---- 滚动切换的章节编排：进入 / 离开进度写入 CSS 变量 ---- */
function cacheSectionFx() {
  sectionFx.lastPos = null;
  if (reduce || !scrollContent) { sectionFx.items = []; return; }
  const wide = sc.vw > 860; // 窄屏 CSS 只使用章节标题下划线进度
  sectionFx.items = [...scrollContent.querySelectorAll('.section, .ticker, .footer')].map(el => {
    const rect = el.getBoundingClientRect();
    const ticker = el.classList.contains('ticker');
    const layer = wide ? (ticker ? el : el.querySelector(':scope > .shell')) : null;
    const heading = el.querySelector('.section__head');
    return { layer, heading, ticker, top: rect.top + sc.current, height: rect.height, ep: -1, xp: -1 };
  }).filter(item => item.layer || item.heading);
}
function updateSectionFx() {
  if (!sectionFx.items.length) return;
  if (sectionFx.lastPos === sc.current) return;
  sectionFx.lastPos = sc.current;
  const vh = sc.vh;
  for (const item of sectionFx.items) {
    const viewTop = item.top - sc.current;
    // 进入进度按区块自身高度收敛：短区块（如页脚）完全进入视口时即完全显现
    const enterSpan = Math.max(1, Math.min(item.height * 0.9, vh * 0.55));
    const ep = smooth01(clamp01((vh - viewTop) / enterSpan));
    if (Math.abs(ep - item.ep) > 0.0015) {
      item.ep = ep;
      item.layer?.style.setProperty('--ep', ep.toFixed(3));
      item.heading?.style.setProperty('--heading-progress', ep.toFixed(3));
    }
    if (!item.layer || item.ticker) continue;
    const xp = smooth01(clamp01((vh * 0.9 - (viewTop + item.height)) / (vh * 0.7)));
    if (Math.abs(xp - item.xp) > 0.0015) {
      item.xp = xp;
      item.layer.style.setProperty('--xp', xp.toFixed(3));
    }
  }
}

/* ---- Things I build 入场编排：标题/列表各自进入视口时触发 ---- */
function cachePortfolioFx() {
  portfolioFx.head = document.querySelector('.portfolio');
  portfolioFx.list = document.querySelector('.portfolio__list');
  if (!portfolioFx.head) return;
  portfolioFx.headTop = portfolioFx.head.getBoundingClientRect().top + sc.current;
  portfolioFx.listTop = portfolioFx.list
    ? portfolioFx.list.getBoundingClientRect().top + sc.current
    : portfolioFx.headTop + sc.vh * 0.4;
  portfolioFx.enterStart = portfolioFx.headTop - sc.vh * 0.95;
  portfolioFx.enterEnd = portfolioFx.headTop - sc.vh * 0.4;
  if (portfolioFx.opened) portfolioFx.head.classList.add('is-open');
}
function updatePortfolioFx() {
  if (reduce || !portfolioFx.head || portfolioFx.done) return;
  const trigger = sc.current + sc.vh * 0.86;
  if (!portfolioFx.headLive && portfolioFx.headTop < trigger) {
    portfolioFx.headLive = true;
    portfolioFx.head.classList.add('is-live');
  }
  if (!portfolioFx.listLive && portfolioFx.list && portfolioFx.listTop < sc.current + sc.vh * 0.9) {
    portfolioFx.listLive = true;
    portfolioFx.list.classList.add('is-live');
  }
  if (!portfolioFx.opened) {
    const span = Math.max(portfolioFx.enterEnd - portfolioFx.enterStart, 1);
    const p = smooth01(clamp01((sc.current - portfolioFx.enterStart) / span));
    if (Math.abs(p - portfolioFx.lastP) > 0.0008 || portfolioFx.lastP < 0) {
      portfolioFx.lastP = p;
      portfolioFx.head.style.setProperty('--pfx', p.toFixed(4));
    }
    if (p >= 0.999) {
      portfolioFx.opened = true;
      portfolioFx.head.classList.add('is-open');
      portfolioFx.head.style.removeProperty('--pfx');
    }
  }
  if (portfolioFx.headLive && portfolioFx.listLive && portfolioFx.opened) portfolioFx.done = true;
}

/* ---- 章节切换：柱状幕布 + 缓动长距离滚动 ---- */
function scrollDestination(selector) {
  if (!selector || !selector.startsWith('#')) return null;
  const el = document.querySelector(selector);
  if (!el) return null;
  const rect = el.getBoundingClientRect();
  return Math.min(Math.max(0, rect.top + (nativeScroll ? window.scrollY : sc.current)), sc.max);
}
function jumpScroll(dest) {
  navFx.tweening = false;
  sc.dirty = true;
  sc.current = dest;
  sc.target = dest;
  if (!nativeScroll) scrollContent.style.transform = `translate3d(0,${-dest}px,0)`;
  window.scrollTo(0, dest);
}
function tweenWindowScroll(dest, duration = 1.05, ease = 'power4.inOut') {
  if (navFx.tween) navFx.tween.kill();
  navFx.tweening = true;
  const proxy = { y: sc.current };
  navFx.tween = gsap.to(proxy, {
    y: dest, duration, ease,
    onUpdate() {
      sc.target = proxy.y;
      window.scrollTo(0, proxy.y);
    },
    onComplete() {
      navFx.tween = null;
      navFx.tweening = false;
      sc.target = Math.min(window.scrollY, sc.max);
    }
  });
}
function navigateTo(target, meta = {}) {
  const dest = scrollDestination(target);
  if (dest === null) return;
  if (reduce) { jumpScroll(dest); return; }
  if (navFx.busy) return;
  const root = $('#pageTransition');
  if (!root) { tweenWindowScroll(dest); return; }
  navFx.busy = true;
  const cols = [...root.querySelectorAll('.page-transition__cols i')];
  const caption = root.querySelector('.page-transition__caption');
  const idxEl = $('#pageTransitionIdx');
  const labelEl = $('#pageTransitionLabel');
  if (idxEl) idxEl.textContent = meta.index || '';
  if (labelEl) labelEl.textContent = meta.label || '';
  gsap.killTweensOf([cols, caption]);
  gsap.set(root, { autoAlpha: 1 });
  gsap.set(cols, { scaleY: 0, transformOrigin: '50% 100%' });
  gsap.set(caption, { autoAlpha: 0, y: 26, filter: 'blur(10px)' });
  const tl = gsap.timeline({
    defaults: { ease: 'power4.inOut' },
    onComplete() {
      navFx.busy = false;
      gsap.set(root, { autoAlpha: 0 });
    }
  });
  tl.to(cols, { scaleY: 1, duration: 0.62, stagger: 0.045 })
    .to(caption, { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.4, ease: 'power3.out' }, 0.34)
    .add(() => tweenWindowScroll(dest, 1.05, 'power4.inOut'), 0.5)
    .to(caption, { autoAlpha: 0, y: -20, filter: 'blur(8px)', duration: 0.32, ease: 'power2.in' }, 1.12)
    .to(cols, { scaleY: 0, transformOrigin: '50% 0%', duration: 0.7, stagger: { each: 0.04, from: 'end' } }, 1.2);
}
function navMeta(href, fallbackLabel = '', fallbackIndex = '') {
  const link = document.querySelector(`#menuNav a[href="${href}"]`);
  return {
    label: link?.dataset.navLabel || fallbackLabel,
    index: link?.dataset.navIndex || fallbackIndex
  };
}

/* =================================================================
   4. 主渲染循环
================================================================= */
let last = performance.now();
let renderedFade = -1, coveredSince = null, hiddenTime = 0;
let placeOrbit = true;
function tick(now) {
  requestAnimationFrame(tick);
  if (document.hidden) { last = now; return; }
  if (sc.resizePending) resizeViewport();
  const deltaMs = Math.max(0, now - last);
  const dt = Math.min(deltaMs / 1000, 0.05);
  const scrollDt = Math.min(deltaMs / 1000, 0.25);
  last = now; elapsed += dt;

  // 触摸滚动由浏览器合成线程负责，只读取被动 scroll 事件更新的位置。
  // iOS 弹性回滚可能超出文档两端，限制动画进度，避免负的行星关键帧下标。
  const target = Math.max(0, Math.min(sc.target, sc.max));
  const scrollChanged = sc.dirty || target !== sc.current;
  if (scrollChanged) {
    sc.dirty = false;
    if (nativeScroll) {
      sc.current = target;
    } else {
      sc.current += (target - sc.current) * (reduce ? 1 : 1 - Math.exp(-scrollDt * 8.4));
      if (Math.abs(target - sc.current) < 0.05) sc.current = target;
      scrollContent.style.transform = `translate3d(0,${-sc.current}px,0)`;
    }
  }
  const p = clamp01(sc.current / sc.max);

  if (scrollChanged) {
    checkReveals();
    updateSectionFx();
    updatePortfolioFx();
    updateScrollUI(p);
    if (bgFx.about) {
      const span = Math.max(bgFx.end - bgFx.start, 1);
      celestialFade = 1 - smooth01(clamp01((sc.current - bgFx.start) / span));
    }
  }
  if (scrollChanged || bgFx.light !== lightMode || bgFx.t !== themeProxy.t || bgFx.pending !== palettePending) {
    bgFx.light = lightMode;
    bgFx.t = themeProxy.t;
    bgFx.pending = palettePending;
    updateBgTransition();
  }

  if (useCursor && trail.has) {
    if (cur.rx !== cur.mx || cur.ry !== cur.my) {
      cur.rx += (cur.mx - cur.rx) * 0.18;
      cur.ry += (cur.my - cur.ry) * 0.18;
      if (Math.abs(cur.mx - cur.rx) < 0.01) cur.rx = cur.mx;
      if (Math.abs(cur.my - cur.ry) < 0.01) cur.ry = cur.my;
      ring.style.transform = `translate(${cur.rx}px,${cur.ry}px) translate(-50%,-50%)`;
    }
    if (document.documentElement.dataset.edition === 'orbit') drawCursorTrail();
  }

  if (drawEdition({ time: elapsed, dt, x: pointer.x, y: pointer.y, scroll: sc.current, progress: p, fade: celestialFade, light: lightMode })) {
    renderedFade = -1;
    coveredSince = null;
    return;
  }
  if (bgFx.scene && bgFx.p > 0.001 && !lightMode) {
    initAuroraBlobs();
    tickAuroraBlobs();
    if (useCursor) {
      const tx = pointer.x * 26, ty = pointer.y * 18;
      if (Math.abs(tx - auroraParallax.x) > 0.005 || Math.abs(ty - auroraParallax.y) > 0.005) {
        auroraParallax.x += (tx - auroraParallax.x) * 0.05;
        auroraParallax.y += (ty - auroraParallax.y) * 0.05;
        bgFx.scene.style.setProperty('--mx', auroraParallax.x.toFixed(2) + 'px');
        bgFx.scene.style.setProperty('--my', auroraParallax.y.toFixed(2) + 'px');
      }
    }
  }
  if (!renderer) return;

  // 夜间正文的不透明极光完全覆盖画布后停止提交 WebGL。等幕布和场景的
  // 1.1s / .2s 过渡均完成，回滑或切换主题的第一个可见帧即恢复。
  if (bgFx.scene && bgFx.p === 1 && !lightMode && !palettePending && themeProxy.t === 0) {
    coveredSince ??= now;
    if (now - coveredSince > 1200) { hiddenTime += dt; return; }
  } else {
    coveredSince = null;
  }

  if (renderedFade !== celestialFade) {
    updateBodyCelestial(themeProxy.t, celestialFade);
    renderedFade = celestialFade;
  }

  // 夜间背景等于清屏色；纯加法混合中贡献为零的粒子无需执行顶点噪声和光栅化。
  dayBackdrop.visible = dayBackdrop.material.uniforms.uTheme.value !== 0;
  planetPoints.visible = planetPoints.material.uniforms.uFade.value !== 0;
  ringPoints.visible = ringPoints.material.uniforms.uFade.value !== 0;
  groups.stars.visible = starMat.uniforms.uReveal.value !== 0;
  // 仅剩白昼纸面时，最亮通道为 linear(#f2) + .02 < .91，低于 .92 的辉光阈值。
  const paperOnly = themeProxy.t === 1 && !polyMesh.visible && !polyEdges.visible &&
    !planetPoints.visible && !ringPoints.visible && !groups.stars.visible;
  bloom.enabled = bloom.strength > 0 && !(paperOnly && bloom.threshold >= 0.92 - Number.EPSILON);
  if (starMat && groups.stars && groups.stars.visible) starMat.uniforms.uTime.value = elapsed;
  if ((planetPoints && planetPoints.visible) || (ringPoints && ringPoints.visible)) {
    for (const m of colorMats) m.uniforms.uTime.value = elapsed;
  }
  dayPointer.x += (pointer.x - dayPointer.x) * 0.035;
  dayPointer.y += (pointer.y - dayPointer.y) * 0.035;
  if (dayBackdrop && dayBackdrop.visible) {
    const bu = dayBackdrop.material.uniforms;
    bu.uTime.value = elapsed;
    bu.uAspect.value = camera.aspect;
    bu.uPointer.value.set(dayPointer.x, dayPointer.y);
  }

  // 自转
  groups.spin.rotation.y += (dt + hiddenTime) * params.spin;
  groups.stars.rotation.y += (dt + hiddenTime) * 0.005;
  hiddenTime = 0;
  // 多面体（白天可见时）：拖拽旋转 + 高级阻尼惯性 + 缓和的环境自转
  if (polyMesh && polyMesh.visible) {
    if (!polyDrag.active) {
      // 松手后：角速度按阻尼衰减，平滑滑行直至停止
      polyDrag.velX *= POLY_DAMP;
      polyDrag.velY *= POLY_DAMP;
      if (Math.abs(polyDrag.velX) < 1e-5) polyDrag.velX = 0;
      if (Math.abs(polyDrag.velY) < 1e-5) polyDrag.velY = 0;
      // 几乎静止时回归柔和的环境自转，避免完全僵住
      const idle = dt * polyParams.spin;
      const reside = Math.min(1, (Math.abs(polyDrag.velX) + Math.abs(polyDrag.velY)) / 0.01);
      polyhedron.rotateOnWorldAxis(polyDrag._ay, polyDrag.velY + idle * (1 - reside));
      polyhedron.rotateOnWorldAxis(polyDrag._ax, polyDrag.velX + idle * 0.35 * (1 - reside));
    }
  }

  // 滚动驱动行星
  const st = planetState(p);
  if (camera.aspect <= 1) {
    // Fit the planet between the title and description in portrait view.
    const distance = camera.position.z - st.z;
    const halfHeight = distance / camera.projectionMatrix.elements[5];
    const halfWidth = halfHeight * camera.aspect;
    const contentGap = Math.max(.24, Math.min(.415, (sc.vh - 180) / 1750));
    const radius = Math.min(halfWidth * .75, halfHeight * contentGap);
    st.x *= .35 * halfWidth / KEYS[0].x;
    st.y += -.19 * halfHeight - KEYS[0].y;
    st.s *= radius / Math.hypot(1, radius / distance) / KEYS[0].s;
  }
  const drift = placeOrbit || reduce ? 1 : 1 - Math.exp(-dt * 3.71);
  placeOrbit = false;
  groups.drift.position.x += (st.x - groups.drift.position.x) * drift;
  groups.drift.position.y += (st.y - groups.drift.position.y) * drift;
  groups.drift.position.z += (st.z - groups.drift.position.z) * drift;
  groups.drift.scale.x += (st.s - groups.drift.scale.x) * drift;
  groups.drift.scale.y = groups.drift.scale.z = groups.drift.scale.x;

  // 鼠标视差
  camera.position.x += (pointer.x * 0.55 - camera.position.x) * 0.04;
  camera.position.y += (-pointer.y * 0.4 - camera.position.y) * 0.04;
  camera.lookAt(0, 0, 0);
  groups.universe.rotation.y += (pointer.x * 0.12 - groups.universe.rotation.y) * 0.04;
  groups.universe.rotation.x += (pointer.y * 0.08 - groups.universe.rotation.x) * 0.04;

  // 鼠标↔行星 邻近交互：把行星中心投到屏幕，按鼠标接近程度淡入淡出
  if (useCursor && planetPoints.visible) {
    planetPoints.getWorldPosition(_planetWorld);
    _planetWorld.project(camera);                       // → NDC (-1~1)
    const aspect = camera.aspect;
    const ndcY = -pointer.y;                            // pointer.y 向下为正，NDC 向上为正
    const dx = (pointer.x - _planetWorld.x) * aspect;
    const dy = ndcY - _planetWorld.y;
    const dist = Math.hypot(dx, dy);
    // 行星屏幕半径随缩放变化，命中范围随之自适应
    const reach = 0.55 * groups.drift.scale.x;
    const target = Math.max(0, 1 - dist / reach);        // 越近越强
    interact.strength += (target - interact.strength) * 0.08;  // 平滑淡入淡出
    // 鼠标在屏幕空间的位置（NDC，柔和跟随）
    interact.px += (pointer.x - interact.px) * 0.12;
    interact.py += (ndcY - interact.py) * 0.12;
    for (const m of colorMats) {
      m.uniforms.uPointer.value.set(interact.px, interact.py);
      m.uniforms.uPointerStrength.value = interact.strength;
      m.uniforms.uAspect.value = aspect;
    }
  }

  composer.render(dt);
}

/* =================================================================
   5. 主题切换（黑 / 白）
================================================================= */
const themeColors = { dark: new THREE.Color('#000104'), light: new THREE.Color('#ece7dd') };
const themeProxy = { t: 0 };
let lightMode = false;
let refreshControlPanel = null;   // 控制面板重渲染回调（initControls 注入）
let palettePending = false;
let themeTween = null;

function applyThemeFrame() {
  if (!renderer) return;
  const t = themeProxy.t;
  const bgT = bgThemeAt(t);
  const c = themeColors.dark.clone().lerp(themeColors.light, bgT);
  renderer.setClearColor(c, 1);
  applyBloom(bgT);
  mats.forEach(m => m.uniforms.uTheme.value = t);
  updateBodyCelestial(t);
  if (palettePending && !lightMode && bgT <= 0.045) {
    palettePending = false;
    document.body.classList.remove('light');
  }
}

function setTheme(toLight, instant = false, deferPaletteMs = 0) {
  lightMode = toLight;
  updateChrome(toLight);
  palettePending = false;
  if (toLight) {
    document.body.classList.add('light');
  } else if (deferPaletteMs > 0 && !instant) {
    // 昼 → 夜：UI 配色等 WebGL 背景按 sRGB 感知真正沉暗后再切换，避免亮底上切出暗色阴影与文字
    palettePending = true;
  } else {
    document.body.classList.remove('light');
  }
  saveSetting('mf-theme', toLight ? 'light' : 'dark');
  // 控制面板随主题切换内容（夜=粒子，昼=多面体）
  if (refreshControlPanel) refreshControlPanel();

  if (themeTween) themeTween.kill();
  if (instant) {
    themeProxy.t = toLight ? 1 : 0;
    applyThemeFrame();
    return;
  }
  themeTween = gsap.to(themeProxy, {
    t: toLight ? 1 : 0,
    duration: toLight ? 1.35 : 1.9,
    ease: toLight ? 'power3.inOut' : 'none',
    onUpdate: applyThemeFrame,
    onComplete() {
      themeTween = null;
      applyThemeFrame();
    }
  });
}

// 背景/辉光使用的主题进度：
// 入夜（!lightMode）用线性进度 p = 1 - t 驱动，并以 2.2 次幂补偿 OutputPass 的 sRGB 伽马，
// 让白昼纸底在 0~40% 阶段平滑沉入纯黑，避免线性插值导致背景停留在亮灰。
function bgThemeAt(t) {
  if (lightMode) return Math.pow(smooth01(clamp01(t)), 1.35);
  const p = 1 - clamp01(t);
  const dayVis = 1 - smooth01(clamp01(p / 0.4));
  return Math.pow(dayVis, 2.2);
}

// 入夜行星渐入进度（0→1）：等背景沉暗且多面体退场后（p: 0.36→1.0）再从 0 平滑渐入，
// 用 2.6 次幂补偿加法粒子 + OutputPass sRGB 伽马，确保视觉上柔和渐现而非瞬间弹出。
function nightRevealAt(t) {
  const p = 1 - clamp01(t);
  const raw = smooth01(clamp01((p - 0.36) / 0.64));
  return Math.pow(raw, 2.6);
}

// 入夜星空渐入进度：略早于行星柔和浮现
function starRevealAt(t) {
  const p = 1 - clamp01(t);
  const raw = smooth01(clamp01((p - 0.32) / 0.68));
  return Math.pow(raw, 2.2);
}

// 主界面天体随主题进度 t（0=夜·粒子小行星，1=昼·彩色多面体）交叉淡入淡出
function updateBodyCelestial(t, scrollFade = celestialFade) {
  celestialFade = scrollFade;
  const bgTheme = bgThemeAt(t);
  if (dayBackdrop) {
    dayBackdrop.material.uniforms.uTheme.value = bgTheme;
  }
  const night = lightMode ? 0 : nightRevealAt(t);
  // 粒子行星/行星环：白昼淡出，入夜按伽马补偿曲线平滑渐入
  const planetFade = (lightMode ? Math.pow(1 - clamp01(t), 1.8) : night) * scrollFade;
  colorMats.forEach(m => { if (m.uniforms.uFade) m.uniforms.uFade.value = planetFade; });
  // 入夜时仅对粒子行星/行星环做轻微呼吸舒展，不影响正在退场的多面体
  const pProgress = smooth01(clamp01(((1 - clamp01(t)) - 0.36) / 0.64));
  const pScale = lightMode ? 1 : (0.93 + 0.07 * pProgress);
  if (planetPoints) planetPoints.scale.setScalar(pScale);
  if (ringPoints) ringPoints.scale.setScalar(pScale);
  // 星空随昼夜柔和显现与退场
  if (starMat) {
    starMat.uniforms.uReveal.value = lightMode ? Math.pow(1 - clamp01(t), 2.0) : starRevealAt(t);
  }
  // 多面体：白昼淡入；入夜在背景沉暗阶段（p: 0→0.34）先干净退场，避免与渐入行星重叠
  const polyFade = lightMode
    ? clamp01(t) * scrollFade
    : Math.pow(1 - smooth01(clamp01((1 - clamp01(t)) / 0.34)), 1.8) * scrollFade;
  if (polyMesh) {
    polyMesh.material.opacity = polyFade;
    polyMesh.visible = polyFade > 0.001;
  }
  if (polyEdges) {
    polyEdges.material.opacity = polyFade * polyParams.edges;
    polyEdges.visible = polyFade > 0.001;
  }
  if (polyLight) polyLight.intensity = polyFade * 2.2;
  if (polyAmbient) polyAmbient.intensity = polyFade * 0.9;
}

// 带"扫光线划过屏幕"的主题切换：光线掠过中段时再真正换肤，过渡更高级
let sweepBusy = false;
function toggleThemeWithSweep() {
  const toLight = !lightMode;
  if (sweepBusy) return;
  if (reduce) {
    setTheme(toLight, true);
    return;
  }
  if (!renderer || document.documentElement.dataset.edition !== 'orbit') {
    if (!document.startViewTransition) { setTheme(toLight, true); return; }
    sweepBusy = true;
    const transition = document.startViewTransition(() => setTheme(toLight, true));
    transition.finished.finally(() => { sweepBusy = false; });
    return;
  }
  const sweep = $('#themeSweep');
  if (!sweep) { setTheme(toLight); return; }
  sweepBusy = true;

  const DUR = 1.05;             // 与 CSS --sweep-dur 一致（秒）
  sweep.style.setProperty('--sweep-dur', `${DUR}s`);
  sweep.classList.toggle('theme-sweep--to-light', toLight);
  sweep.classList.toggle('theme-sweep--to-dark', !toLight);
  // 重启动画
  sweep.classList.remove('active');
  void sweep.offsetWidth;
  sweep.classList.add('active');

  if (toLight) {
    // 夜 → 昼：光线行至屏幕中段（约 42%）时换肤，让黑白切换被柔光掩盖
    setTimeout(() => setTheme(true), DUR * 1000 * 0.42);
  } else {
    // 昼 → 夜：暮色扫光开始的同时在底下压暗 WebGL 背景与多面体；
    // UI 配色延后到背景真正沉暗（bgT <= 0.045）才切换，不会闪白也不会露出黑色字边泛光
    setTheme(false, false, DUR * 1000 * 0.42);
  }
  // 动画结束后收起遮罩
  setTimeout(() => { sweep.classList.remove('active'); sweepBusy = false; }, DUR * 1000 + 60);
}

/* =================================================================
   5b. 粒子控制面板（密度 / 颜色 / 亮度 …）
================================================================= */
// 将当前 params 中的颜色类参数推送到 shader uniforms
function applyVisualParams() {
  colorMats.forEach(m => {
    m.uniforms.uBrightness.value = params.brightness;
    m.uniforms.uSaturation.value = params.saturation;
    m.uniforms.uHue.value = params.hue;
    m.uniforms.uPointerPull.value = params.pointerPull;
  });
  if (starMat) starMat.uniforms.uBrightness.value = params.starBrightness;
  applyBloom(bgThemeAt(themeProxy.t));
}

// 辉光随昼夜变化：夜间更克制（保住纯黑底），白昼略柔和
function applyBloom(t = themeProxy.t) {
  if (!bloom) return;
  bloom.strength = Math.max(0, params.bloom - t * 0.3);
  bloom.radius = 0.2 + t * 0.08;
  // 白昼提高阈值：等高线纸底不参与泛光，只让金属高光发光
  bloom.threshold = 0.7 + t * 0.22;
}

// 密度变化需重建几何体
function rebuildParticles() {
  if (!planetPoints) return;
  groups.spin.remove(planetPoints, ringPoints);
  [planetPoints, ringPoints].forEach(p => {
    p.geometry.dispose();
    const i = mats.indexOf(p.material);
    if (i > -1) mats.splice(i, 1);
    const j = colorMats.indexOf(p.material);
    if (j > -1) colorMats.splice(j, 1);
    p.material.dispose();
  });
  planetPoints = buildPlanet();
  ringPoints = buildRings();
  groups.spin.add(planetPoints, ringPoints);
  colorMats.forEach(m => m.uniforms.uTheme.value = themeProxy.t);
  updateBodyCelestial(themeProxy.t);
}

const CONTROL_DEFS = [
  { key: 'density',        label: 'Density',        min: 0.2, max: 2,   step: 0.05, fmt: v => `${Math.round(v * 100)}%`, rebuild: true },
  { key: 'brightness',     label: 'Brightness',     min: 0.3, max: 2.2, step: 0.05, fmt: v => v.toFixed(2) },
  { key: 'saturation',     label: 'Saturation',     min: 0,   max: 2,   step: 0.05, fmt: v => v.toFixed(2) },
  { key: 'hue',            label: 'Hue shift',      min: 0,   max: 1,   step: 0.01, fmt: v => `${Math.round(v * 360)}°` },
  { key: 'starBrightness', label: 'Stars',          min: 0,   max: 2,   step: 0.05, fmt: v => v.toFixed(2) },
  { key: 'bloom',          label: 'Glow',           min: 0,   max: 1.8, step: 0.05, fmt: v => v.toFixed(2), apply: true },
  { key: 'spin',           label: 'Spin',           min: 0,   max: 0.25,step: 0.005,fmt: v => v.toFixed(3) },
  { key: 'pointerPull',    label: 'Cursor pull',    min: 0,   max: 0.4, step: 0.01, fmt: v => v.toFixed(2) },
  { key: 'trailLength',    label: 'Trail length',   min: 4,   max: 40,  step: 1,    fmt: v => `${Math.round(v)}`, trail: true },
  { key: 'trailWidth',     label: 'Trail width',    min: 1,   max: 20,  step: 0.5,  fmt: v => v.toFixed(1) },
  { key: 'trailGlow',      label: 'Trail glow',     min: 0,   max: 30,  step: 1,    fmt: v => `${Math.round(v)}` },
  { key: 'trailHue',       label: 'Trail color',    min: 0,   max: 360, step: 1,    fmt: v => `${Math.round(v)}°` },
  { key: 'trailFade',      label: 'Trail fade',     min: 0,   max: 1,   step: 0.05, fmt: v => v.toFixed(2) }
];

// Daytime polyhedron controls
const POLY_CONTROL_DEFS = [
  { key: 'hue',    label: 'Hue',        min: 0,   max: 360, step: 1,    fmt: v => `${Math.round(v)}°` },
  { key: 'metal',  label: 'Metalness',  min: 0,   max: 1,   step: 0.01, fmt: v => v.toFixed(2) },
  { key: 'rough',  label: 'Roughness',  min: 0,   max: 1,   step: 0.01, fmt: v => v.toFixed(2) },
  { key: 'size',   label: 'Size',       min: 0.6, max: 1.8, step: 0.05, fmt: v => v.toFixed(2) },
  { key: 'detail', label: 'Detail',     min: 0,   max: 5,   step: 1,    fmt: v => `${Math.round(v)}`, rebuild: true },
  { key: 'edges',  label: 'Edge glow',  min: 0, max: 1,   step: 0.05, fmt: v => v.toFixed(2) },
  { key: 'spin',   label: 'Spin',       min: 0,   max: 1,   step: 0.02, fmt: v => v.toFixed(2) }
];

function initControls() {
  const panel = $('#fxPanel'), btn = $('#fxBtn'), body = $('#fxBody');
  if (!panel || !btn || !body) return;

  const titleEn = panel.querySelector('.fx-panel__title');
  const titleCn = panel.querySelector('.fx-panel__title-cn');
  const subEl = panel.querySelector('.fx-panel__sub');

  const defaults = { ...params };
  const polyDefaults = { ...polyParams };
  let rebuildTimer = null;

  // 根据当前主题渲染对应的控制面板（夜=粒子，昼=多面体）
  function renderPanel() {
    const isLight = lightMode;
    const defs = isLight ? POLY_CONTROL_DEFS : CONTROL_DEFS;
    const store = isLight ? polyParams : params;

    // 面板标题随模式切换
    if (titleEn) titleEn.childNodes[0] && (titleEn.childNodes[0].textContent = isLight ? 'Polyhedron' : 'Particles');
    if (titleCn) titleCn.textContent = isLight ? 'Polyhedron controls' : 'Particle controls';
    if (subEl) subEl.textContent = isLight ? 'Shape the day form' : 'Fine-tune the scene';

    body.innerHTML = defs.map(d => `
      <label class="fx-row" data-key="${d.key}">
        <span class="fx-row__label">${d.label}</span>
        <input type="range" class="fx-range" min="${d.min}" max="${d.max}" step="${d.step}" value="${store[d.key]}" />
        <span class="fx-row__val">${d.fmt(store[d.key])}</span>
      </label>`).join('') + `
      <button class="fx-reset" id="fxReset">Reset</button>`;

    body.querySelectorAll('.fx-row').forEach(row => {
      const def = defs.find(d => d.key === row.dataset.key);
      const range = row.querySelector('.fx-range');
      const val = row.querySelector('.fx-row__val');
      range.addEventListener('input', () => {
        const v = parseFloat(range.value);
        store[def.key] = v;
        val.textContent = def.fmt(v);
        if (isLight) {
          // 多面体
          if (def.rebuild) { clearTimeout(rebuildTimer); rebuildTimer = setTimeout(rebuildPolyhedron, 90); }
          else { applyPolyParams(); updateBodyCelestial(themeProxy.t); }
        } else {
          // 粒子
          if (def.rebuild) { clearTimeout(rebuildTimer); rebuildTimer = setTimeout(rebuildParticles, 90); }
          else if (def.trail) { rebuildTrailPoints(); }
          else { applyVisualParams(); }
        }
      });
    });

    $('#fxReset').addEventListener('click', () => {
      if (isLight) {
        Object.assign(polyParams, polyDefaults);
        rebuildPolyhedron();
        updateBodyCelestial(themeProxy.t);
      } else {
        Object.assign(params, defaults);
        rebuildParticles();
        applyVisualParams();
        rebuildTrailPoints();
      }
      body.querySelectorAll('.fx-row').forEach(row => {
        const def = defs.find(d => d.key === row.dataset.key);
        row.querySelector('.fx-range').value = store[def.key];
        row.querySelector('.fx-row__val').textContent = def.fmt(store[def.key]);
      });
    });
  }
  // 暴露给主题切换调用
  refreshControlPanel = renderPanel;
  renderPanel();

  // 开关面板
  const toggle = (state) => {
    const open = state ?? !panel.classList.contains('open');
    panel.classList.toggle('open', open);
    btn.classList.toggle('is-active', open);
    btn.setAttribute('aria-expanded', open);
    // 与聊天面板互斥，避免右上角重叠
    if (open) {
      const cp = $('#chatPanel'), cpBtn = $('#presenceBtn');
      cp?.classList.remove('open'); cpBtn?.classList.remove('is-active');
    }
  };
  btn.addEventListener('click', e => { e.stopPropagation(); toggle(); });
  // 点击面板外区域关闭
  document.addEventListener('click', e => {
    if (panel.classList.contains('open') && !panel.contains(e.target) && !btn.contains(e.target)) toggle(false);
  });
  panel.addEventListener('click', e => e.stopPropagation());

  applyVisualParams();
}

/* =================================================================
   6. 菜单 / 磁吸 / 光标 / 锚点滚动
================================================================= */
const cur = { mx: 0, my: 0, rx: 0, ry: 0 };
const ring = $('#cursorRing'), dot = $('#cursorDot');

/* ---- 鼠标流体拖尾（弹性点链 + 渐变描边 + 辉光）---- */
const trail = {
  canvas: null, ctx: null, dpr: 1,
  pts: [],              // 弹性跟随节点 {x,y}
  target: { x: 0, y: 0 }, has: false,
  prevX: 0, prevY: 0,   // 上一帧头节点位置（算速度）
  intensity: 0,         // 速度驱动的拖尾强度（0~1，静止衰减）
  fadeFrames: 0         // 余迹清屏预算：无拖尾时避免每帧清空整张画布
};
function initCursorTrail() {
  if (!useCursor) return;
  trail.canvas = $('#cursorTrail');
  if (!trail.canvas) return;
  trail.ctx = trail.canvas.getContext('2d');
  trail.dpr = renderDpr;
  trail.canvas.width = innerWidth * trail.dpr;
  trail.canvas.height = innerHeight * trail.dpr;
  trail.target.x = innerWidth / 2;
  trail.target.y = innerHeight / 2;
  rebuildTrailPoints();
}
function rebuildTrailPoints() {
  const n = Math.round(params.trailLength);
  const x = trail.target.x, y = trail.target.y;
  trail.pts = Array.from({ length: n }, () => ({ x, y }));
}
function drawCursorTrail() {
  const { ctx, pts } = trail;
  if (!ctx || !pts.length || !trail.has) return;
  if (!trail.fadeFrames && trail.intensity < 0.01 &&
      Math.abs(trail.target.x - trail.prevX) < 0.001 && Math.abs(trail.target.y - trail.prevY) < 0.001) return;
  const dpr = trail.dpr;

  // 第一个节点弹性追随鼠标，其余依次跟随前一个（链式惯性）
  const head = pts[0];
  head.x += (trail.target.x - head.x) * 0.35;
  head.y += (trail.target.y - head.y) * 0.35;
  for (let i = 1; i < pts.length; i++) {
    pts[i].x += (pts[i - 1].x - pts[i].x) * 0.32;
    pts[i].y += (pts[i - 1].y - pts[i].y) * 0.32;
  }

  // 头节点速度 → 目标强度：动得越快越浓，静止趋近 0
  const vx = head.x - trail.prevX, vy = head.y - trail.prevY;
  trail.prevX = head.x; trail.prevY = head.y;
  const speed = Math.hypot(vx, vy);
  const targetI = Math.min(1, speed / 5);           // 5px/帧 即达满强度，轻移也明显
  // 上升极快、回落慢，移动时立即出现，停下后缓慢消失
  const ease = targetI > trail.intensity ? 0.7 : 0.06;
  trail.intensity += (targetI - trail.intensity) * ease;

  const active = trail.has && trail.intensity >= 0.01;
  if (!active) {
    if (trail.fadeFrames <= 0) return;
    trail.fadeFrames--;
  } else {
    trail.fadeFrames = 40;
  }

  // 半透明清屏：旧帧逐步消散，形成柔和余迹
  ctx.shadowBlur = 0;
  ctx.globalCompositeOperation = 'destination-out';
  ctx.fillStyle = `rgba(0,0,0,${0.12 + params.trailFade * 0.5})`;
  ctx.fillRect(0, 0, trail.canvas.width, trail.canvas.height);

  if (!active) return;
  const gi = trail.intensity;

  // 拖尾绘制
  ctx.globalCompositeOperation = 'lighter';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.shadowBlur = params.trailGlow * dpr;

  const h = params.trailHue;
  for (let i = 0; i < pts.length - 1; i++) {
    const t = i / (pts.length - 1);
    const a = pts[i], b = pts[i + 1];
    const w = params.trailWidth * dpr * (1 - t) * gi + 0.4;
    const hue = (h + t * 50) % 360;
    const alpha = (1 - t) * 0.85 * gi;
    ctx.strokeStyle = `hsla(${hue},100%,68%,${alpha})`;
    ctx.shadowColor = `hsla(${hue},100%,60%,${alpha})`;
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(a.x * dpr, a.y * dpr);
    ctx.lineTo(b.x * dpr, b.y * dpr);
    ctx.stroke();
  }

  // 头部高光点
  ctx.shadowBlur = params.trailGlow * 1.6 * dpr;
  ctx.shadowColor = `hsla(${h},100%,75%,${0.9 * gi})`;
  ctx.fillStyle = `hsla(${h},100%,92%,${0.95 * gi})`;
  ctx.beginPath();
  ctx.arc(head.x * dpr, head.y * dpr, params.trailWidth * 0.55 * dpr * gi, 0, Math.PI * 2);
  ctx.fill();
}

/* =================================================================
   5c. 在线人数 + 聊天面板（WebSocket 实时服务）
================================================================= */
const chat = {
  online: 0,
  socket: null,
  reconnectTimer: null,
  reconnectAttempts: 0,
  intentionalClose: false,
  clientId: '',
  name: '',
  color: '#27e0ff',
  pending: []
};

function initLiveChat() {
  const btn = $('#presenceBtn'), panel = $('#chatPanel');
  if (!btn || !panel) return;
  const countEl = $('#presenceCount'), onlineEl = $('#chatOnline');
  const identityEl = $('#chatIdentity'), statusEl = $('#chatStatus');
  const form = $('#chatForm'), input = $('#chatInput'), list = $('#chatMessages');
  if (!form || !input || !list) return;

  const readStoredName = () => {
    try { return localStorage.getItem('mf-chat-name') || ''; } catch (_) { return ''; }
  };
  const saveName = name => {
    try { localStorage.setItem('mf-chat-name', name); } catch (_) {}
  };
  const initialName = readStoredName().trim();
  chat.name = initialName || `Guest-${Math.floor(1000 + Math.random() * 9000)}`;
  saveName(chat.name);

  const setOnline = n => {
    const valid = Number.isFinite(Number(n));
    chat.online = valid ? Math.max(0, Number(n)) : 0;
    const value = valid ? String(chat.online) : '—';
    if (countEl) countEl.textContent = value;
    if (onlineEl) onlineEl.textContent = value;
  };
  const setStatus = (state, message) => {
    panel.dataset.chatState = state;
    btn.dataset.chatState = state;
    if (statusEl) statusEl.textContent = message;
    if (identityEl) identityEl.textContent = chat.name ? `· ${chat.name}` : '· connecting';
  };
  const validColor = color => /^#[0-9a-f]{6}$/i.test(String(color || '')) ? color : '#7c8bff';
  const clearMessages = message => {
    list.replaceChildren();
    list.dataset.empty = 'true';
    if (message) {
      const empty = document.createElement('div');
      empty.className = 'chat-empty';
      empty.textContent = message;
      list.appendChild(empty);
    }
  };

  const appendMessage = ({ name = 'Visitor', text = '', self = false, color = '#7c8bff', tag = '' }) => {
    const cleanName = String(name || 'Visitor').trim() || 'Visitor';
    const el = document.createElement('div');
    el.className = 'chat-msg' + (self ? ' chat-msg--self' : '');

    const avatar = document.createElement('span');
    avatar.className = 'chat-msg__avatar';
    avatar.style.setProperty('--c', validColor(color));
    avatar.textContent = cleanName.charAt(0).toUpperCase();

    const body = document.createElement('div');
    body.className = 'chat-msg__body';
    const nameEl = document.createElement('span');
    nameEl.className = 'chat-msg__name';
    nameEl.textContent = cleanName;
    if (tag) {
      const tagEl = document.createElement('i');
      tagEl.textContent = tag;
      nameEl.appendChild(tagEl);
    }
    const textEl = document.createElement('p');
    textEl.className = 'chat-msg__text';
    textEl.textContent = text;
    body.append(nameEl, textEl);
    el.append(avatar, body);

    list.querySelector('.chat-empty')?.remove();
    list.removeAttribute('data-empty');
    list.appendChild(el);
    list.scrollTop = list.scrollHeight;
  };

  const renderHistory = messages => {
    clearMessages('No messages yet — start the conversation.');
    if (!Array.isArray(messages) || !messages.length) return;
    clearMessages();
    messages.forEach(message => appendMessage({
      ...message,
      self: message.clientId === chat.clientId
    }));
  };

  const scheduleReconnect = () => {
    if (chat.intentionalClose || chat.reconnectTimer) return;
    chat.reconnectAttempts += 1;
    const delay = Math.min(10000, 800 * (2 ** Math.min(chat.reconnectAttempts - 1, 4)));
    setOnline(null);
    setStatus('reconnecting', `Reconnecting in ${Math.ceil(delay / 1000)}s…`);
    chat.reconnectTimer = setTimeout(() => {
      chat.reconnectTimer = null;
      connect();
    }, delay);
  };

  const connect = () => {
    if (chat.intentionalClose) return;
    if (chat.socket && [WebSocket.OPEN, WebSocket.CONNECTING].includes(chat.socket.readyState)) return;
    const protocol = location.protocol === 'https:' ? 'wss' : 'ws';
    setStatus(chat.reconnectAttempts ? 'reconnecting' : 'connecting', 'Connecting to live room…');
    try {
      const socket = new WebSocket(`${protocol}://${location.host}/ws/chat`);
      chat.socket = socket;

      socket.addEventListener('open', () => {
        setStatus('connecting', 'Joining live room…');
        socket.send(JSON.stringify({ type: 'join', name: chat.name, path: location.pathname }));
      });
      socket.addEventListener('message', event => {
        let payload;
        try { payload = JSON.parse(event.data); } catch (_) { return; }
        if (payload.type === 'welcome') {
          chat.clientId = payload.clientId || chat.clientId;
          chat.name = payload.name || chat.name;
          chat.color = validColor(payload.color);
          chat.reconnectAttempts = 0;
          saveName(chat.name);
          setStatus('connected', `Live room connected · ${chat.name}`);
          return;
        }
        if (payload.type === 'history') {
          renderHistory(payload.messages);
          setOnline(payload.online);
          return;
        }
        if (payload.type === 'presence:update') {
          setOnline(payload.online);
          return;
        }
        if (payload.type === 'message:new' && payload.message) {
          const message = payload.message;
          const self = message.clientId === chat.clientId;
          appendMessage({ ...message, self });
          if (self) {
            const index = chat.pending.indexOf(message.text);
            if (index >= 0) chat.pending.splice(index, 1);
          }
          return;
        }
        if (payload.type === 'error') {
          const failed = chat.pending.pop();
          if (failed && !input.value) input.value = failed;
          setStatus('connected', payload.message || 'Message was not sent.');
        }
      });
      socket.addEventListener('close', () => {
        if (chat.socket === socket) chat.socket = null;
        setOnline(null);
        if (!chat.intentionalClose) scheduleReconnect();
      });
    } catch (error) {
      console.warn('[chat] connection failed:', error);
      scheduleReconnect();
    }
  };

  form.addEventListener('submit', event => {
    event.preventDefault();
    const text = input.value.trim().slice(0, 240);
    if (!text) return;
    if (!chat.socket || chat.socket.readyState !== WebSocket.OPEN) {
      setStatus('offline', 'Live room is offline — retrying…');
      return;
    }
    chat.pending.push(text);
    chat.socket.send(JSON.stringify({ type: 'message', text }));
    input.value = '';
  });

  const toggle = state => {
    const open = state ?? !panel.classList.contains('open');
    panel.classList.toggle('open', open);
    btn.classList.toggle('is-active', open);
    btn.setAttribute('aria-expanded', open);
    if (open) setTimeout(() => input.focus(), 420);
    if (open) {
      const fx = $('#fxPanel'), fxBtn = $('#fxBtn');
      fx?.classList.remove('open'); fxBtn?.classList.remove('is-active');
    }
  };
  btn.addEventListener('click', event => { event.stopPropagation(); toggle(); });
  document.addEventListener('click', event => {
    if (panel.classList.contains('open') && !panel.contains(event.target) && !btn.contains(event.target)) toggle(false);
  });
  panel.addEventListener('click', event => event.stopPropagation());
  addEventListener('beforeunload', () => {
    chat.intentionalClose = true;
    clearTimeout(chat.reconnectTimer);
    chat.socket?.close(1000, 'Page closed');
  }, { once: true });

  setOnline(null);
  setStatus('connecting', 'Connecting to live room…');
  connect();
}

/* =================================================================
   多面体拖拽旋转：左键按在多面体上拖动 → 跟随鼠标旋转；
   松手后以高级阻尼惯性继续滑行，速度由抛出时的角速度决定。
================================================================= */
function initPolyDrag() {
  if (!useCursor) return;
  const canvas = renderer?.domElement;
  if (!canvas) return;

  // 把客户端坐标换算到 NDC 并对多面体做命中检测
  const hitPoly = (clientX, clientY) => {
    if (document.documentElement.dataset.edition !== 'orbit' || !polyMesh || !polyMesh.visible) return false;
    polyDrag.ndc.set((clientX / innerWidth) * 2 - 1, -(clientY / innerHeight) * 2 + 1);
    polyDrag.raycaster.setFromCamera(polyDrag.ndc, camera);
    return polyDrag.raycaster.intersectObject(polyMesh, false).length > 0;
  };

  // 交互式 UI 守卫：当鼠标落在面板/菜单/表单控件等浮层上时，
  // 即使多面体在它们后方被射线命中，也不抢交互（不抓球、不显示抓手）。
  const overInteractiveUI = target =>
    target instanceof Element &&
    !!target.closest(
      '.header, .chat-panel, .fx-panel, .menu, button, a, input, textarea, select, label, [data-link], [data-magnetic]'
    );

  // 悬停反馈：可拖拽时让光标环放大（复用 hover 样式）
  addEventListener('mousemove', e => {
    if (polyDrag.active) return;
    if (overInteractiveUI(e.target)) {
      if (polyDrag.hover) { polyDrag.hover = false; ring.classList.remove('is-grab'); }
      return;
    }
    const over = hitPoly(e.clientX, e.clientY);
    if (over !== polyDrag.hover) {
      polyDrag.hover = over;
      ring.classList.toggle('is-grab', over);
    }
  });

  // 监听 window：页面内容层(.scroll-content)覆盖在画布之上，
  // 但只有真正命中多面体时才启动拖拽，其余点击不受影响。
  addEventListener('pointerdown', e => {
    if (e.button !== 0) return;                  // 仅左键
    if (overInteractiveUI(e.target)) return;     // 鼠标在面板/按钮等 UI 上 → 不抓球
    if (!hitPoly(e.clientX, e.clientY)) return;  // 必须按在多面体上
    polyDrag.active = true;
    polyDrag.lastX = e.clientX;
    polyDrag.lastY = e.clientY;
    polyDrag.velX = 0; polyDrag.velY = 0;        // 抓住时清空惯性
    ring.classList.add('is-grabbing');
    e.preventDefault();
  });

  addEventListener('pointermove', e => {
    if (!polyDrag.active) return;
    cur.mx = e.clientX; cur.my = e.clientY;
    dot.style.transform = `translate(${e.clientX}px,${e.clientY}px) translate(-50%,-50%)`;
    pointer.x = (e.clientX / innerWidth) * 2 - 1;
    pointer.y = (e.clientY / innerHeight) * 2 - 1;
    trail.target.x = e.clientX; trail.target.y = e.clientY; trail.has = true;

    const dx = e.clientX - polyDrag.lastX;
    const dy = e.clientY - polyDrag.lastY;
    polyDrag.lastX = e.clientX;
    polyDrag.lastY = e.clientY;
    const ROT = 0.0085;
    const ry = dx * ROT;
    const rx = dy * ROT;
    polyhedron.rotateOnWorldAxis(polyDrag._ay, ry);
    polyhedron.rotateOnWorldAxis(polyDrag._ax, rx);
    polyDrag.velY = polyDrag.velY * 0.6 + ry * 0.4;
    polyDrag.velX = polyDrag.velX * 0.6 + rx * 0.4;
  });

  const release = () => {
    if (!polyDrag.active) return;
    polyDrag.active = false;
    ring.classList.remove('is-grabbing');
  };
  addEventListener('pointerup', release);
  addEventListener('pointercancel', release);
  addEventListener('blur', release);
  document.addEventListener('mouseleave', e => {
    if (!e.relatedTarget && !e.toElement) release();
  });
}

/* =================================================================
   Selected-work detail sheet (opened from the project index)
================================================================= */
function initWorkModal() {
  const modal = $('#workModal');
  if (!modal) return;
  const rows = [...document.querySelectorAll('#workList .work-row')];
  if (!rows.length) return;
  const items = rows.map(row => ({
    idx: row.dataset.idx || '',
    title: row.dataset.title || '',
    cat: row.dataset.cat || '',
    year: row.dataset.year || '',
    desc: row.dataset.desc || '',
    gradient: row.dataset.grad || ''
  }));
  const overlay = $('#workModalOverlay');
  const content = modal.querySelector('.work-modal__content');
  const art = $('#workModalArt');
  const titleEl = $('#workModalTitle');
  const catEl = $('#workModalCat');
  const descEl = $('#workModalDesc');
  const yearEl = $('#workModalYear');
  const artIdx = $('#workModalArtIdx');
  const countEl = $('#workModalCount');
  const closeBtn = $('#workModalClose');
  const cta = $('#workModalCta');
  const prev = $('#workModalPrev');
  const next = $('#workModalNext');
  let index = 0;
  let lastTrigger = null;
  let closeTimer = 0;
  let isOpen = false;
  const pad = n => String(n).padStart(2, '0');

  const render = i => {
    index = (i + items.length) % items.length;
    const item = items[index];
    titleEl.textContent = item.title;
    catEl.textContent = item.cat;
    descEl.textContent = item.desc;
    yearEl.textContent = item.year;
    artIdx.textContent = item.idx || pad(index + 1);
    art.style.setProperty('--plate', printFor(index));
    art.style.setProperty('--g', item.gradient || 'linear-gradient(135deg,#8b8cff,#63e2ff)');
    countEl.textContent = `${pad(index + 1)} / ${pad(items.length)}`;
  };

  const openAt = (i, trigger) => {
    lastTrigger = trigger || null;
    clearTimeout(closeTimer);
    modal.classList.remove('is-closing');
    render(Number.isInteger(i) ? i : 0);
    isOpen = true;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.documentElement.classList.add('modal-lock');
    setTimeout(() => { try { closeBtn?.focus({ preventScroll: true }); } catch (_) {} }, 80);
  };

  const close = () => {
    if (!isOpen) return;
    isOpen = false;
    modal.classList.remove('open');
    modal.classList.add('is-closing');
    modal.setAttribute('aria-hidden', 'true');
    document.documentElement.classList.remove('modal-lock');
    clearTimeout(closeTimer);
    closeTimer = setTimeout(() => modal.classList.remove('is-closing'), 620);
    if (lastTrigger) { try { lastTrigger.focus({ preventScroll: true }); } catch (_) {} }
  };

  rows.forEach((row, i) => {
    row.addEventListener('click', event => {
      event.preventDefault();
      openAt(i, row);
    });
  });
  overlay?.addEventListener('click', close);
  closeBtn?.addEventListener('click', close);
  prev?.addEventListener('click', () => render(index - 1));
  next?.addEventListener('click', () => render(index + 1));
  cta?.addEventListener('click', event => {
    event.preventDefault();
    close();
    navigateTo('#contact', navMeta('#contact', 'Contact', '04'));
  });
  addEventListener('keydown', event => {
    if (!isOpen) return;
    if (event.key === 'Escape') close();
    else if (event.key === 'ArrowLeft') render(index - 1);
    else if (event.key === 'ArrowRight') render(index + 1);
  });
  addEventListener('wheel', event => {
    if (isOpen && !content?.contains(event.target)) event.preventDefault();
  }, { passive: false });
}

/* ---- 行悬停聚光：把指针位置写进 CSS 变量，给行内径向光斑定位 ---- */
function initRowSpotlights() {
  if (!useCursor) return;
  document.querySelectorAll('.work-row, .folio-row').forEach(row => {
    let raf = 0, cx = 0, cy = 0, inside = false;
    const apply = () => {
      raf = 0;
      if (!inside) return;
      const rect = row.getBoundingClientRect();
      row.style.setProperty('--mx', `${(((cx - rect.left) / rect.width) * 100).toFixed(2)}%`);
      row.style.setProperty('--my', `${(((cy - rect.top) / rect.height) * 100).toFixed(2)}%`);
    };
    row.addEventListener('pointermove', event => {
      inside = true; cx = event.clientX; cy = event.clientY;
      if (!raf) raf = requestAnimationFrame(apply);
    }, { passive: true });
    row.addEventListener('pointerleave', () => {
      inside = false;
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
      row.style.setProperty('--mx', '50%');
      row.style.setProperty('--my', '50%');
    });
  });
}

/* ---- 悬浮预览卡：列表行跟随鼠标滑动、倾斜、交叉淡切 ---- */
function initHoverPreviews() {
  if (!useCursor) return;
  const setup = (list, preview, rowSelector, build) => {
    if (!list || !preview) return;
    const rows = [...list.querySelectorAll(rowSelector)];
    if (!rows.length) return;
    gsap.set(preview, {
      x: innerWidth / 2, y: innerHeight / 2, scale: 0.92,
      rotateX: 0, rotateY: 0, transformPerspective: 1000
    });
    const moveX = gsap.quickTo(preview, 'x', { duration: 0.55, ease: 'power3.out' });
    const moveY = gsap.quickTo(preview, 'y', { duration: 0.55, ease: 'power3.out' });
    const turnX = gsap.quickTo(preview, 'rotationY', { duration: 0.7, ease: 'power3.out' });
    const turnY = gsap.quickTo(preview, 'rotationX', { duration: 0.7, ease: 'power3.out' });

    const showRow = (row) => {
      preview.querySelectorAll('[data-preview-layer]').forEach(layer => {
        if (layer.dataset.closing === '1') return;
        layer.dataset.closing = '1';
        gsap.to(layer, {
          opacity: 0, y: -10, scale: 0.985, duration: 0.28, ease: 'power2.in',
          onComplete: () => layer.remove()
        });
      });
      const fresh = build(row);
      fresh.dataset.previewLayer = '1';
      preview.appendChild(fresh);
      gsap.fromTo(fresh, { opacity: 0, y: 14, scale: 0.985 },
        { opacity: 1, y: 0, scale: 1, duration: 0.55, ease: 'power3.out', delay: 0.04 });
      fresh.querySelectorAll('[data-line]').forEach((line, index) => {
        gsap.fromTo(line, { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.55, delay: 0.1 + index * 0.055, ease: 'power3.out' });
      });
      preview.classList.add('active');
      gsap.to(preview, { scale: 1, duration: 0.5, ease: 'power3.out' });
    };

    rows.forEach(row => {
      let raf = 0, cx = 0, cy = 0;
      const applyMove = () => {
        raf = 0;
        const pw = preview.offsetWidth || 300;
        const ph = preview.offsetHeight || 300;
        const maxX = Math.max(12, innerWidth - pw - 12);
        const maxY = Math.max(12, innerHeight - ph - 12);
        moveX(Math.min(Math.max(12, cx + 26), maxX));
        moveY(Math.min(Math.max(12, cy + 20), maxY));
        const rect = row.getBoundingClientRect();
        const nx = Math.max(0, Math.min(1, (cx - rect.left) / rect.width));
        const ny = Math.max(0, Math.min(1, (cy - rect.top) / rect.height));
        turnX((nx - 0.5) * 6);
        turnY(-(ny - 0.5) * 4);
      };
      // The gallery and film layouts already display the artwork in each link.
      const hasCover = () => row.classList.contains('work-row') &&
        ['sumi','cinema'].includes(document.documentElement.dataset.edition);
      row.addEventListener('pointerenter', () => { if (!hasCover()) showRow(row); });
      row.addEventListener('pointermove', event => {
        if (hasCover()) return;
        cx = event.clientX; cy = event.clientY;
        if (!raf) raf = requestAnimationFrame(applyMove);
      }, { passive: true });
      row.addEventListener('pointerleave', () => {
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
        turnX(0); turnY(0);
      });
    });
    list.addEventListener('pointerleave', () => {
      preview.classList.remove('active');
      gsap.to(preview, { scale: 0.92, duration: 0.35, ease: 'power2.out' });
      turnX(0); turnY(0);
    });
  };

  setup($('#workList'), $('#workPreview'), '.work-row', row => {
    const d = row.dataset;
    const inner = document.createElement('div');
    inner.className = 'work-preview__inner';
    inner.style.setProperty('--plate', row.style.getPropertyValue('--plate'));
    inner.style.setProperty('--g', d.grad || 'linear-gradient(135deg,#8b8cff,#63e2ff)');
    inner.innerHTML = `
      <div class="work-preview__visual">
        <span class="work-preview__idx">${escapeHtml(d.idx || '')}</span>
        <span class="work-preview__year">${escapeHtml(d.year || '')}</span>
      </div>
      <div class="preview__meta">
        <span class="preview__title" data-line>${escapeHtml(d.title || '')}</span>
      </div>
      <p class="preview__desc" data-line>${escapeHtml(d.desc || '')}</p>
      <div class="preview__foot" data-line>
        <span>${escapeHtml(d.cat || '')}</span>
        <span class="preview__arrow">→</span>
      </div>`;
    return inner;
  });

  setup($('#portfolioList'), $('#folioPreview'), '.folio-row', row => {
    const d = row.dataset;
    const inner = document.createElement('div');
    inner.className = 'folio-preview__inner';
    inner.style.setProperty('--g', d.grad || 'linear-gradient(135deg,#8b8cff,#63e2ff)');
    const img = d.img && d.img !== '#'
      ? `<img src="${escapeHtml(d.img)}" alt="" loading="lazy" />`
      : '';
    inner.innerHTML = `
      <div class="folio-preview__visual${img ? ' has-image' : ''}">
        ${img}
        <span class="folio-preview__year">${escapeHtml(d.year || '')}</span>
        <span class="folio-preview__title">${escapeHtml(d.title || '')}</span>
      </div>
      <div class="preview__meta">
        <span class="preview__cat" data-line>${escapeHtml(d.role || '')}</span>
      </div>
      <div class="preview__foot" data-line>
        <span>Open case</span>
        <span class="preview__arrow">→</span>
      </div>`;
    return inner;
  });
}

let dismissMenu;
function initInteractions() {
  // Let a touch steer the artwork without cancelling native pan or pinch.
  if (nativeScroll && !reduce) {
    const stage = $('#home');
    const steer = event => {
      if (!event.isPrimary || event.pointerType === 'mouse') return;
      pointer.x = (event.clientX / innerWidth) * 2 - 1;
      pointer.y = (event.clientY / innerHeight) * 2 - 1;
    };
    const release = event => {
      if (event.pointerType !== 'mouse') pointer.x = pointer.y = 0;
    };
    for (const type of ['pointerdown','pointermove']) stage.addEventListener(type, steer, { passive: true });
    for (const type of ['pointerup','pointercancel']) stage.addEventListener(type, release, { passive: true });
  }
  // 自定义光标
  if (useCursor) {
    addEventListener('mousemove', e => {
      if (!trail.has) {
        document.body.classList.add('pointer-active');
        cur.rx = e.clientX;
        cur.ry = e.clientY;
        ring.style.transform = `translate(${cur.rx}px,${cur.ry}px) translate(-50%,-50%)`;
      }
      cur.mx = e.clientX; cur.my = e.clientY;
      dot.style.transform = `translate(${e.clientX}px,${e.clientY}px) translate(-50%,-50%)`;
      pointer.x = (e.clientX / innerWidth) * 2 - 1;
      pointer.y = (e.clientY / innerHeight) * 2 - 1;
      trail.target.x = e.clientX; trail.target.y = e.clientY; trail.has = true;
    });
    document.querySelectorAll('a,button,[data-link]').forEach(el => {
      el.addEventListener('mouseenter', () => ring.classList.add('is-hover'));
      el.addEventListener('mouseleave', () => ring.classList.remove('is-hover'));
    });
    // Cursor label: contextual actions read on the ring itself.
    const labelEl = $('#cursorLabel');
    document.addEventListener('pointerover', event => {
      const target = event.target instanceof Element ? event.target.closest('[data-cursor]') : null;
      if (target && labelEl) {
        labelEl.textContent = target.dataset.cursor || 'View';
        ring.classList.add('has-label');
      } else {
        ring.classList.remove('has-label');
      }
    });
    document.addEventListener('mouseleave', () => {
      ring.classList.remove('has-label', 'is-hover');
      document.body.classList.remove('pointer-active');
      trail.has = false;
    });
  }

  // 磁吸按钮
  if (useCursor) {
    document.querySelectorAll('[data-magnetic]').forEach(el => {
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        gsap.to(el, {
          x: (e.clientX - r.left - r.width / 2) * 0.4,
          y: (e.clientY - r.top - r.height / 2) * 0.4,
          duration: 0.6, ease: 'power3.out'
        });
      });
      el.addEventListener('mouseleave', () =>
        gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1,0.4)' }));
    });
  }

  // 菜单开关：保持菜单层到收场动画结束，避免点击后直接闪退。
  const menu = $('#menu'), menuBtn = $('#menuBtn'), menuLabel = $('#menuLabel');
  const menuMain = $('#menuMain'), stylePanel = $('#stylePanel');
  const openStyles = $('#openStyles'), stylesBack = $('#stylesBack');
  let open = false;
  let menuCloseTimer = 0, coverTimer = 0;
  let stylesOpen = false;
  let panelMotion = [];
  // Both pages occupy the same grid cell during the handover. Cancelled
  // transitions always resolve to the last requested page, even on rapid Esc.
  function settlePanels() {
    for (const animation of panelMotion) {
      animation.onfinish = null;
      animation.cancel();
    }
    panelMotion = [];
    menuMain.hidden = stylesOpen;
    stylePanel.hidden = !stylesOpen;
    menu.classList.remove('switching');
  }
  function setStylePanel(show, focus = true) {
    if (stylesOpen === show) return;
    settlePanels();
    stylesOpen = show;
    if (!show) cancelEdition();
    const incoming = show ? stylePanel : menuMain;
    const outgoing = show ? menuMain : stylePanel;
    incoming.hidden = incoming.inert = false;
    outgoing.inert = true;
    openStyles.setAttribute('aria-expanded', String(show));
    menu.scrollTop = 0;
    if (focus) (show ? stylesBack : openStyles).focus({preventScroll:true});
    if (reduce || !focus) { settlePanels(); return; }

    const dir = show ? 1 : -1;
    menu.classList.add('switching');
    const animate = (node, frames, duration, delay = 0) => {
      const anim = node.animate(frames, {duration, delay, fill:'both'});
      panelMotion.push(anim);
      return anim;
    };
    animate(outgoing, [
      {opacity:1, transform:'none', easing:'ease-in-out'},
      {opacity:.85, transform:`translateX(${1.3*dir}%) scale(.981,1.017)`, offset:.34, easing:'ease-in'},
      {opacity:0, transform:`translateX(${-8*dir}%) scale(1.04,.9)`}
    ], 355).onfinish = () => { outgoing.hidden = true; };
    // Stretch along the movement, compress on landing and release in two
    // diminishing waves. Let each row trail the artwork by a few frames.
    const spring = (node, delay, distance) => animate(node, [
      {opacity:0,transform:`translateX(${distance*dir}px) scale(.87,1.08)`,easing:'cubic-bezier(.22,.64,.31,1)'},
      {opacity:1,transform:`translateX(${-distance*.09*dir}px) scale(1.038,.954)`,offset:.40,easing:'ease-in-out'},
      {opacity:1,transform:`translateX(${distance*.032*dir}px) scale(.984,1.021)`,offset:.62,easing:'ease-in-out'},
      {opacity:1,transform:`translateX(${-distance*.009*dir}px) scale(1.005,.995)`,offset:.81,easing:'ease-in-out'},
      {opacity:1,transform:'none'}
    ], 940, delay);
    animate(incoming,[{opacity:0},{opacity:1}],180,225);
    spring(show ? $('.styles__intro') : menuMain, 215, 86);
    if (show) {
      [...$('#styleList').children].forEach((row, i) => spring(row, 250 + i * 52, 108));
    }
    panelMotion.at(-1).onfinish = settlePanels;
  }
  openStyles.addEventListener('click', () => setStylePanel(true));
  stylesBack.addEventListener('click', () => setStylePanel(false));
  const openMenu = () => {
    clearTimeout(menuCloseTimer);
    clearTimeout(coverTimer);
    setStylePanel(false, false);
    const rings = $('.menu__orbit g');
    if (!rings.childElementCount) {
      rings.innerHTML = Array.from({length:80}, (_, i) => {
        const phase = i * Math.PI / 40;
        const radius = 121 + 23 * Math.sin(phase * 3);
        return `<ellipse cx="75" rx="${radius}" ry="${47 + 26 * Math.cos(phase * 3)}" transform="rotate(${i * 4.5}) rotate(${38 + 23 * Math.sin(phase * 3)} 75 0)"/>`;
      }).join('');
    }
    open = true;
    menu.inert = false;
    menu.scrollTop = 0;
    scrollContent.inert = true;
    $('#sectionRail').inert = true;
    coverTimer = setTimeout(() => document.documentElement.classList.add('menu-covered'), reduce ? 0 : 540);
    menu.classList.remove('is-closing');
    menu.classList.add('open');
    document.body.classList.add('menu-active');
    menu.setAttribute('aria-hidden', 'false');
    menuBtn.focus({ preventScroll: true });
    menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn.setAttribute('aria-label', 'Close menu');
    menuLabel.textContent = 'Close';
  };
  const closeMenu = (afterClose) => {
    if (!open) { afterClose?.(); return; }
    open = false;
    settlePanels();
    cancelEdition();
    clearTimeout(coverTimer);
    document.documentElement.classList.remove('menu-covered');
    if (menu.contains(document.activeElement)) menuBtn.focus({ preventScroll: true });
    menu.inert = true;
    scrollContent.inert = false;
    $('#sectionRail').inert = false;
    menu.classList.add('is-closing');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Open menu');
    menuLabel.textContent = 'Menu';
    clearTimeout(menuCloseTimer);
    menuCloseTimer = window.setTimeout(() => {
      menu.classList.remove('open', 'is-closing');
      document.body.classList.remove('menu-active');
      menu.setAttribute('aria-hidden', 'true');
      setStylePanel(false, false);
      afterClose?.();
    }, reduce ? 0 : 540);
  };
  dismissMenu = closeMenu;
  const toggleMenu = state => (state === true || (state === undefined && !open)) ? openMenu() : closeMenu();
  menuBtn.addEventListener('click', () => toggleMenu());
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && open) {
      if (!stylesOpen) closeMenu();
      else setStylePanel(false);
    }
    if (event.key !== 'Tab' || !open) return;
    const last = [...menu.querySelectorAll('a,button')].filter(el => !el.closest('[hidden],[inert]')).at(-1);
    if (event.shiftKey && document.activeElement === menuBtn) {
      event.preventDefault(); last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault(); menuBtn.focus();
    }
  });

  // 主题按钮
  $('#themeToggle').addEventListener('click', () => toggleThemeWithSweep());

  // 锚点平滑滚动
  document.querySelectorAll('#railList button').forEach(button => {
    button.addEventListener('click', () => navigateTo(button.dataset.target, {
      label: button.dataset.label || '',
      index: button.dataset.index || ''
    }));
  });
  document.querySelectorAll('[data-scroll]').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const target = a.getAttribute('href');
      const meta = { label: a.dataset.navLabel || '', index: a.dataset.navIndex || '' };
      closeMenu();
      navigateTo(target, meta);
    });
  });
  $('#logo').addEventListener('click', e => {
    e.preventDefault();
    closeMenu();
    navigateTo('#home', navMeta('#home', 'Home', '01'));
  });
  $('#explore').addEventListener('click', () => navigateTo('#about', navMeta('#about')));

  // 作品 / 个人作品 行内聚光与悬浮预览卡
  initRowSpotlights();
  initHoverPreviews();

  // 滚动同步
  addEventListener('scroll', () => {
    if (!navFx.tweening) sc.target = window.scrollY;
  }, { passive: true });

  // Footer actions
  $('#backToTop')?.addEventListener('click', () => {
    navigateTo('#home', navMeta('#home', 'Home', '01'));
  });

  // Copy the contact address with graceful fallback.
  const copyEmail = $('#copyEmail');
  const emailHint = $('#copyEmailHint');
  copyEmail?.addEventListener('click', async () => {
    const email = $('#contactEmail')?.textContent?.trim() || '';
    if (!email) return;
    let copied = false;
    try {
      await navigator.clipboard.writeText(email);
      copied = true;
    } catch (_) {
      const field = document.createElement('textarea');
      field.value = email;
      field.setAttribute('readonly', '');
      field.style.cssText = 'position:fixed;left:-9999px;opacity:0';
      document.body.appendChild(field);
      field.select();
      try { copied = document.execCommand('copy'); } catch (_) {}
      field.remove();
    }
    if (emailHint) emailHint.textContent = copied ? 'Copied to clipboard' : 'Copy failed — select the address';
    setTimeout(() => { if (emailHint) emailHint.textContent = 'Copy address'; }, 2200);
  });

  // Footer clock follows the timezone selected in the admin content settings.
  const time = $('#localTime'), heroTime = $('#heroTime');
  const updateTime = () => {
    if (!time && !heroTime) return;
    const timeZone = (time || heroTime).dataset.timeZone || 'Europe/Berlin';
    let label = '--:--';
    try {
      const parts = new Intl.DateTimeFormat('en-GB', {
        hour: '2-digit', minute: '2-digit', timeZone, timeZoneName: 'short'
      }).formatToParts(new Date());
      const hour = parts.find(part => part.type === 'hour')?.value || '--';
      const minute = parts.find(part => part.type === 'minute')?.value || '--';
      const zone = parts.find(part => part.type === 'timeZoneName')?.value || '';
      label = `${hour}:${minute}${zone ? ` ${zone}` : ''}`;
    } catch (_) {}
    if (time) time.textContent = label;
    if (heroTime) heroTime.textContent = label;
  };
  updateTime(); setInterval(updateTime, 1000 * 30);
}

/* =================================================================
   7. 加载器 → 进场
================================================================= */
let loaderProgressDone = false;
let bootReady = false;
let loaderHidden = false;
function finishLoader() {
  if (loaderHidden) return;
  loaderHidden = true;
  updateLoaderBrand(100);
  const loader = $('#loader');
  gsap.to(loader, {
    autoAlpha: 0, duration: reduce ? 0.08 : 0.42, ease: 'power3.inOut',
    onComplete() {
      loader.style.display = 'none';
      document.body.classList.remove('is-loading');
      revealActive = true;
      // Hero 内容随加载器一起进场，避免毛玻璃卡片要等轻微滚动才出现
      document.querySelectorAll('#home .reveal, #home .reveal-text, #home .row-reveal')
        .forEach(el => el.classList.add('is-visible'));
      checkReveals();
      requestAnimationFrame(() => checkReveals());
      // 标题入场结束后放开遮罩，让悬停磁吸位移不被行裁切
      const heroTitle = $('#heroTitle');
      if (heroTitle) setTimeout(() => heroTitle.classList.add('is-mask-off'), reduce ? 0 : 1650);
    }
  });
}
function runLoader() {
  const count = $('#loaderCount'), bar = $('#loaderBar'), loader = $('#loader');
  const obj = { v: 0 };
  updateLoaderBrand(0);
  gsap.to(obj, {
    v: 100, duration: reduce ? 0.05 : 0.78, ease: 'power2.inOut',
    onUpdate() {
      const n = Math.round(obj.v);
      count.textContent = n;
      bar.style.width = n + '%';
      updateLoaderBrand(n);
    },
    onComplete() {
      updateLoaderBrand(100);
      loaderProgressDone = true;
      if (bootReady) finishLoader();
    }
  });
}

/* =================================================================
   8. Resize
================================================================= */
function onResize(event) {
  // 同帧 resize、地址栏变化及内容高度变化合并到下一次绘制之前。
  if (!event) sc.refreshLayout = true;
  sc.resizePending = true;
}
function resizeViewport() {
  sc.resizePending = false;
  const w = innerWidth, h = innerHeight;
  if (!w || !h) return;
  const changed = w !== sc.vw || h !== sc.vh;
  if (!changed && !sc.refreshLayout && scrollContent.offsetHeight === sc.height) return;
  sc.refreshLayout = false;
  setBodyHeight(); cacheReveals(); cacheBgTransition(); cacheRail(); cacheSectionFx(); cachePortfolioFx();
  updateScrollUI.lastPos = null;
  if (!changed) return;
  resizeEdition();
  if (trail.canvas) {
    trail.canvas.width = w * trail.dpr;
    trail.canvas.height = h * trail.dpr;
  }
  if (!renderer || document.documentElement.dataset.edition !== 'orbit') return;
  resizeOrbit(w, h);
}
function resizeOrbit(w, h) {
  placeOrbit = true;
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
  // EffectComposer 已按 DPR 同步所有 pass 的尺寸，不能再用 CSS 尺寸覆盖 bloom。
  composer.setSize(w, h);
}

// 把标题文字拆成单字 <span class="char">，用于逐字 hover 变色（保留 <br>）
function splitTitleChars() {
  document.querySelectorAll('.about .section__title.reveal-text > span').forEach(host => {
    const frag = document.createDocumentFragment();
    host.childNodes.forEach(node => {
      if (node.nodeType === Node.TEXT_NODE) {
        for (const ch of node.textContent) {
          if (ch === ' ') { frag.appendChild(document.createTextNode(' ')); continue; }
          const s = document.createElement('span');
          s.className = 'char';
          s.textContent = ch;
          frag.appendChild(s);
        }
      } else {
        frag.appendChild(node.cloneNode(true)); // 保留 <br/> 等元素
      }
    });
    host.replaceChildren(frag);
  });
}

// Things I build 标题按词拆分：每个词在遮罩内升起（滚动进入时触发）
function splitPortfolioTitle() {
  const host = $('#portfolioTitleText');
  if (!host) return;
  let wi = 0;
  const walk = node => {
    if (node.nodeType === Node.TEXT_NODE) {
      const frag = document.createDocumentFragment();
      node.textContent.split(/(\s+)/).forEach(part => {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
        const mask = document.createElement('span');
        mask.className = 'wm';
        const inner = document.createElement('span');
        inner.className = 'wm__in';
        inner.style.setProperty('--wi', wi++);
        inner.textContent = part;
        mask.appendChild(inner);
        frag.appendChild(mask);
      });
      node.parentNode.replaceChild(frag, node);
    } else if (node.nodeType === Node.ELEMENT_NODE && node.tagName !== 'BR') {
      [...node.childNodes].forEach(walk);
    }
  };
  [...host.childNodes].forEach(walk);
}

// Hero 标题逐字拆分：驱动渐变流光与鼠标磁吸交互
function splitHeroTitleChars() {
  const host = $('#heroTitle');
  if (!host) return;
  let ci = 0;
  const walk = node => {
    if (node.nodeType === Node.TEXT_NODE) {
      const frag = document.createDocumentFragment();
      for (const ch of node.textContent) {
        if (/\s/.test(ch)) { frag.appendChild(document.createTextNode(ch)); continue; }
        const span = document.createElement('span');
        span.className = 'hchar';
        span.style.setProperty('--ci', ci++);
        span.textContent = ch;
        frag.appendChild(span);
      }
      node.parentNode.replaceChild(frag, node);
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      [...node.childNodes].forEach(walk);
    }
  };
  [...host.childNodes].forEach(walk);
}

function initHeroTitleFx() {
  const title = $('#heroTitle');
  if (!title || !useCursor) return;
  const chars = [...title.querySelectorAll('.hchar')];
  if (!chars.length) return;
  let raf = 0, live = false, mx = 0, my = 0;
  const apply = () => {
    raf = 0;
    const radius = Math.max(110, Math.min(sc.vw, sc.vh) * 0.2);
    // 批量读取后再一次写入，避免逐个字符强制重算布局。
    const bounds = live ? chars.map(ch => ch.getBoundingClientRect()) : null;
    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      if (!live) {
        ch.style.setProperty('--pull', '0');
        ch.style.setProperty('--tilt', '0');
        continue;
      }
      const r = bounds[i];
      const dx = mx - (r.left + r.width / 2);
      const dy = my - (r.top + r.height / 2);
      const raw = 1 - Math.hypot(dx, dy) / radius;
      const pull = raw > 0 ? raw * raw * (3 - 2 * raw) : 0;
      ch.style.setProperty('--pull', pull.toFixed(3));
      ch.style.setProperty('--tilt', (pull * Math.max(-1, Math.min(1, dx / radius))).toFixed(3));
    }
  };
  const queue = () => { if (!raf) raf = requestAnimationFrame(apply); };
  title.addEventListener('pointermove', event => {
    live = true; mx = event.clientX; my = event.clientY; queue();
  }, { passive: true });
  title.addEventListener('pointerleave', () => { live = false; queue(); });
  title.addEventListener('pointercancel', () => { live = false; queue(); });
}

/* =================================================================
   启动
================================================================= */
(async function boot() {
  scrollContent = $('#scrollContent');
  await injectContent();
  runLoader();
  lightMode = readSetting('mf-theme') === 'light';
  document.body.classList.toggle('light', lightMode);
  await initEditions({
    reduced: reduce,
    navigate: target => navigateTo(target, navMeta(target)),
    startOrbit() {
      if (renderer) {
        resizeOrbit(innerWidth, innerHeight);
        return;
      }
      if (document.documentElement.classList.contains('no-gl')) return;
      try {
        initThree();
        initPolyDrag();
      } catch (error) {
        console.warn('Using the static orbit artwork', error);
        renderer?.dispose();
        renderer = null;
        document.documentElement.classList.add('no-gl');
      }
    },
    changed(interactive) {
      if (renderer && document.documentElement.dataset.edition !== 'orbit') {
        // Return large color, depth and bloom buffers to WebKit while the
        // other editions are active. Geometry and uniforms can be reused.
        renderer.setSize(1, 1, false);
        composer.setSize(1, 1);
      }
      setTheme(lightMode, true);
      if (!interactive) return;
      jumpScroll(0);
      onResize();
      if (!reduce) $('#heroTitle').animate([{ opacity: 0, transform: 'translateY(24px)' }, { opacity: 1, transform: 'none' }],
        { duration: 760, delay: 100, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' });
    },
    close: () => dismissMenu?.()
  });
  initInteractions();
  initControls();
  initCursorTrail();
  initWorkModal();
  if (import.meta.env.MODE === 'pages') {
    $('#presenceBtn')?.remove();
    $('#chatPanel')?.remove();
  } else if (!isPreview) {
    initLiveChat();
  }
  splitTitleChars();
  splitPortfolioTitle();
  splitHeroTitleChars();
  initHeroTitleFx();

  await Promise.race([
    document.fonts.ready,
    new Promise(resolve => setTimeout(resolve, 700))
  ]);
  setBodyHeight();
  cacheReveals();
  cacheBgTransition();
  cacheRail();
  cacheSectionFx();
  cachePortfolioFx();
  addEventListener('resize', onResize);

  // Desktop shell (Electron): reveal the local control-room shortcut.
  const desktopApi = window.magnetoDesktop;
  if (desktopApi?.isDesktop) {
    document.body.classList.add('is-desktop');
    const control = $('#desktopControlBtn');
    if (control) {
      control.hidden = false;
      control.addEventListener('click', () => desktopApi.openAdmin?.());
    }
  }

  requestAnimationFrame(tick);
  bootReady = true;
  if (loaderProgressDone) finishLoader();
})();
