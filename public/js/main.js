/**
 * Main frontend logic — fetches content and renders the entire page.
 */
(async function () {
  const lang = I18n.getLang();

  // Fetch content
  let content;
  try {
    const res = await fetch('/api/content');
    if (!res.ok) throw new Error('Failed to load content');
    content = await res.json();
  } catch (e) {
    console.warn('Could not load content from API:', e.message);
    return;
  }

  I18n.setContent(content);

  // ── Helper: locale-aware value ────────────────────────────────────
  function t(baseKey) {
    const key = baseKey + '_' + lang;
    const parts = key.split('.');
    let val = content;
    for (const p of parts) {
      if (val == null) return '';
      val = val[p];
    }
    return val || '';
  }

  // ── Render Hero ───────────────────────────────────────────────────
  const heroInner = document.querySelector('.hero__inner');

  // Avatar
  const avatarDiv = document.createElement('div');
  avatarDiv.className = 'hero__avatar';
  avatarDiv.id = 'heroAvatar';
  if (content.hero.avatar) {
    avatarDiv.innerHTML = `<img src="${content.hero.avatar}" alt="${escHtml(content.hero.name)}">`;
  } else {
    const initials = content.hero.name
      ? content.hero.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
      : '?';
    avatarDiv.innerHTML = `<div class="hero__avatar-placeholder">${initials}</div>`;
  }
  const oldAvatar = heroInner.querySelector('.hero__avatar');
  if (oldAvatar) oldAvatar.remove();
  heroInner.insertBefore(avatarDiv, heroInner.firstChild);

  heroInner.querySelector('.hero__greeting').textContent = t('hero.greeting');
  heroInner.querySelector('.hero__name').textContent = content.hero.name;
  heroInner.querySelector('.hero__tagline').textContent = t('hero.tagline');

  // Nav logo
  const navLogo = document.querySelector('.nav__logo');
  if (navLogo) navLogo.textContent = content.hero.name;

  // ── Render About ──────────────────────────────────────────────────
  const aboutDiv = document.getElementById('aboutContent');
  const aboutTitle = document.querySelector('#about .section__title');
  if (aboutTitle) aboutTitle.textContent = t('about.title');
  if (aboutDiv) {
    const paras = content.about['paragraphs_' + lang] || content.about.paragraphs_en || [];
    aboutDiv.innerHTML = `<div class="about__text-card">${paras.map(p => `<p>${p}</p>`).join('')}</div>`;
  }

  // ── Render Projects ───────────────────────────────────────────────
  const projectsTitle = document.querySelector('#projects .section__title');
  if (projectsTitle) projectsTitle.textContent = t('projects.title');
  const projectsGrid = document.getElementById('projectsGrid');
  if (projectsGrid && content.projects.items) {
    projectsGrid.innerHTML = content.projects.items.map(item => {
      const title = item['title_' + lang] || item.title_en || '';
      const desc = item['desc_' + lang] || item.desc_en || '';
      const imgHTML = item.image
        ? `<img src="${item.image}" alt="${escHtml(title)}">`
        : `<div class="project-card__image-placeholder">&#9670;</div>`;
      const linkHTML = item.link && item.link !== '#'
        ? `<a href="${item.link}" class="project-card__link" target="_blank" rel="noopener">${lang === 'zh' ? '了解更多' : 'Learn More'} &rarr;</a>`
        : '';
      return `
        <div class="project-card fade-in">
          <div class="project-card__image">${imgHTML}</div>
          <div class="project-card__body">
            <h3 class="project-card__title">${escHtml(title)}</h3>
            <p class="project-card__desc">${escHtml(desc)}</p>
            ${linkHTML}
          </div>
        </div>`;
    }).join('');
  }

  // ── Render Photography Gallery ────────────────────────────────────
  const galleryTitle = document.querySelector('#gallery .section__title');
  if (galleryTitle) galleryTitle.textContent = t('gallery.title');
  const galleryGrid = document.getElementById('galleryGrid');
  if (galleryGrid && content.gallery && content.gallery.photos) {
    const validPhotos = content.gallery.photos.filter(p => p.url);
    if (validPhotos.length > 0) {
      galleryGrid.innerHTML = validPhotos.map((photo, i) => `
        <div class="gallery__item fade-in" data-index="${i}" data-url="${photo.url}" data-caption="${escHtml(photo['caption_' + lang] || photo.caption_en || '')}">
          <img src="${photo.url}" alt="${escHtml(photo['caption_' + lang] || photo.caption_en || 'Photo')}" loading="lazy">
          <div class="gallery__item-caption">${escHtml(photo['caption_' + lang] || photo.caption_en || '')}</div>
        </div>
      `).join('');

      // Lightbox logic
      initLightbox(validPhotos);
    } else {
      galleryGrid.innerHTML = `<p style="text-align:center;color:var(--text-muted);grid-column:1/-1;padding:2rem">${lang === 'zh' ? '暂无照片，请通过后台添加。' : 'No photos yet. Add some via the admin panel.'}</p>`;
    }
  }

  function initLightbox(photos) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    let currentIndex = 0;

    function open(index) {
      currentIndex = index;
      const photo = photos[index];
      lightboxImg.src = photo.url;
      lightboxCaption.textContent = photo['caption_' + lang] || photo.caption_en || '';
      lightbox.classList.add('lightbox--open');
      document.body.style.overflow = 'hidden';
    }

    function close() {
      lightbox.classList.remove('lightbox--open');
      document.body.style.overflow = '';
    }

    function prev() {
      currentIndex = (currentIndex - 1 + photos.length) % photos.length;
      open(currentIndex);
    }

    function next() {
      currentIndex = (currentIndex + 1) % photos.length;
      open(currentIndex);
    }

    // Click on gallery items
    document.querySelectorAll('.gallery__item').forEach(item => {
      item.addEventListener('click', () => {
        open(parseInt(item.dataset.index));
      });
    });

    lightboxClose.addEventListener('click', close);
    lightboxPrev.addEventListener('click', prev);
    lightboxNext.addEventListener('click', next);

    // Close on background click
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) close();
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('lightbox--open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    });
  }

  // ── Render Contact ────────────────────────────────────────────────
  const contactTitle = document.querySelector('#contact .section__title');
  if (contactTitle) contactTitle.textContent = t('contact.title');
  const contactInner = document.getElementById('contactInner');
  if (contactInner && content.contact) {
    const c = content.contact;
    let html = '<div class="contact__card">';

    if (c.email && c.email !== 'hello@example.com') {
      html += `<div class="contact__item">
        <svg class="contact__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 4L12 13 2 4"/></svg>
        <a href="mailto:${c.email}">${c.email}</a>
      </div>`;
    }

    const socials = [];
    if (c.github && c.github !== 'https://github.com') socials.push({ label: 'GitHub', url: c.github });
    if (c.linkedin) socials.push({ label: 'LinkedIn', url: c.linkedin });
    if (c.twitter) socials.push({ label: 'Twitter', url: c.twitter });

    if (socials.length > 0) {
      html += '<div class="contact__social">';
      html += socials.map(s => `<a href="${s.url}" target="_blank" rel="noopener">${s.label}</a>`).join('');
      html += '</div>';
    } else {
      html += `<p style="color:var(--text-muted);font-size:0.9rem">${lang === 'zh' ? '通过后台添加联系方式' : 'Add contact info via the admin panel'}</p>`;
    }
    html += '</div>';
    contactInner.innerHTML = html;
  }

  // ── Render Footer Widgets ─────────────────────────────────────────
  const widgetsGrid = document.getElementById('widgetsGrid');
  if (widgetsGrid && content.widgets) {
    const w = content.widgets;
    const statusText = t('widgets.status');
    const readingText = t('widgets.currently_reading');
    const listeningText = t('widgets.currently_listening');
    const quoteText = t('widgets.quote_text');
    const quoteAuthor = t('widgets.quote_author');

    widgetsGrid.innerHTML = `
      <div class="widget widget--status fade-in">
        <div class="widget__title">${lang === 'zh' ? '状态' : 'Status'}</div>
        <div class="widget__text"><span class="widget__dot"></span>${escHtml(statusText)}</div>
      </div>

      <div class="widget widget--currently fade-in">
        <div class="widget__title">${lang === 'zh' ? '正在...' : 'Currently'}</div>
        <div class="widget__line">${lang === 'zh' ? '📖 在读：' : '📖 Reading: '}<span>${escHtml(readingText)}</span></div>
        <div class="widget__line">${lang === 'zh' ? '🎧 在听：' : '🎧 Listening: '}<span>${escHtml(listeningText)}</span></div>
      </div>

      <div class="widget widget--quote fade-in">
        <div class="widget__title">${lang === 'zh' ? '一言' : 'Quote'}</div>
        <div class="widget__quote-text">&ldquo;${escHtml(quoteText)}&rdquo;</div>
        <div class="widget__quote-author">&mdash; ${escHtml(quoteAuthor)}</div>
      </div>

      <div class="widget widget--clock fade-in">
        <div class="widget__title">${lang === 'zh' ? '时间' : 'Time'}</div>
        <div class="widget__time" id="widgetTime">--:--</div>
        <div class="widget__date" id="widgetDate">---</div>
      </div>
    `;

    // Start clock
    initClock(lang);
  }

  function initClock(lang) {
    function update() {
      const now = new Date();
      const timeEl = document.getElementById('widgetTime');
      const dateEl = document.getElementById('widgetDate');
      if (!timeEl || !dateEl) return;
      timeEl.textContent = now.toLocaleTimeString(lang === 'zh' ? 'zh-CN' : 'en-US', { hour: '2-digit', minute: '2-digit' });
      dateEl.textContent = now.toLocaleDateString(lang === 'zh' ? 'zh-CN' : 'en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    }
    update();
    setInterval(update, 10000);
  }

  // ── Footer ────────────────────────────────────────────────────────
  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
  const footerName = document.querySelector('.footer__text span[data-i18n="hero.name"]');
  if (footerName) footerName.textContent = content.hero.name;
  const footerBuilt = document.querySelector('.footer__text span[data-i18n="footer.builtWith"]');
  if (footerBuilt) footerBuilt.textContent = t('footer.builtWith') || (lang === 'zh' ? '精心打造' : 'Built with care');

  // ── Nav links localization ────────────────────────────────────────
  document.querySelectorAll('.nav__link').forEach(link => {
    const key = link.getAttribute('data-i18n');
    if (key && I18n.get(key)) link.textContent = I18n.get(key);
  });

  // ── Intersection Observer for fade-in ─────────────────────────────
  const fadeEls = document.querySelectorAll('.fade-in');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in--visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  fadeEls.forEach(el => observer.observe(el));

  // ── Active nav link on scroll ─────────────────────────────────────
  const navLinks = document.querySelectorAll('.nav__link');
  const sections = [...navLinks].map(link => {
    const id = link.getAttribute('href').replace('#', '');
    return document.getElementById(id);
  }).filter(Boolean);

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const top = section.getBoundingClientRect().top;
      if (top < window.innerHeight * 0.4) {
        current = section.id;
      }
    });
    navLinks.forEach(link => {
      link.classList.toggle('nav__link--active', link.getAttribute('href') === '#' + current);
    });
  });

  // ── Language toggle ───────────────────────────────────────────────
  document.getElementById('langToggle').addEventListener('click', () => {
    const newLang = I18n.getLang() === 'en' ? 'zh' : 'en';
    I18n.setLang(newLang);
    location.reload();
  });

  document.body.classList.add('lang-' + lang);
  I18n.updateToggleButton();

})();

// ── Utility ───────────────────────────────────────────────────────────
function escHtml(str) {
  if (str == null) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}
