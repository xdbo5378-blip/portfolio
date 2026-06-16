/**
 * Admin Panel — bilingual, full content management.
 */
(async function () {
  // ── Auth check ─────────────────────────────────────────────────────
  try {
    const authRes = await fetch('/api/auth-check');
    const authData = await authRes.json();
    if (!authData.authenticated) { location.href = '/admin/'; return; }
  } catch (e) { location.href = '/admin/'; return; }

  // ── Admin i18n ─────────────────────────────────────────────────────
  const adminLang = { current: localStorage.getItem('admin-lang') || 'en' };

  const adminStrings = {
    en: {
      'panel.title': 'Portfolio Admin',
      'panel.viewSite': 'View Site ↗',
      'panel.logout': 'Logout',
      'nav.hero': 'Hero',
      'nav.about': 'About',
      'nav.projects': 'Projects',
      'nav.gallery': 'Photography',
      'nav.contact': 'Contact',
      'nav.widgets': 'Widgets',
      'nav.password': 'Password',

      'hero.title': 'Hero Section',
      'hero.subtitle': 'Main landing area',
      'hero.name': 'Full Name',
      'hero.greetingEn': 'Greeting (English)',
      'hero.greetingZh': 'Greeting (中文)',
      'hero.taglineEn': 'Tagline (English)',
      'hero.taglineZh': 'Tagline (中文)',
      'hero.avatar': 'Avatar Image',
      'hero.noImage': 'No image',

      'about.title': 'About Section',
      'about.subtitle': 'Bio / introduction text',
      'about.titleEn': 'Section Title (English)',
      'about.titleZh': 'Section Title (中文)',
      'about.paraEn': 'Paragraphs (English) — one per line',
      'about.paraZh': 'Paragraphs (中文) — 每行一段',

      'projects.title': 'Projects',
      'projects.subtitle': 'Portfolio / work showcase',
      'projects.sectionTitleEn': 'Section Title (English)',
      'projects.sectionTitleZh': 'Section Title (中文)',
      'projects.titleEn': 'Title (EN)',
      'projects.titleZh': 'Title (中文)',
      'projects.descEn': 'Description (EN)',
      'projects.descZh': 'Description (中文)',
      'projects.link': 'Link URL',
      'projects.image': 'Image',
      'projects.noImg': 'No img',
      'projects.add': '+ Add Project',
      'projects.remove': 'Remove',
      'projects.noProjects': 'No projects yet. Click "Add Project" to create one.',
      'projects.projectNum': 'Project #',
      'projects.learnMoreEn': 'Learn More →',
      'projects.learnMoreZh': '了解更多 →',

      'gallery.title': 'Photography Gallery',
      'gallery.subtitle': 'Photo showcase with lightbox',
      'gallery.sectionTitleEn': 'Section Title (English)',
      'gallery.sectionTitleZh': 'Section Title (中文)',
      'gallery.captionEn': 'Caption (English)',
      'gallery.captionZh': 'Caption (中文)',
      'gallery.image': 'Photo',
      'gallery.noImg': 'No photo',
      'gallery.add': '+ Add Photo',
      'gallery.remove': 'Remove',
      'gallery.noPhotos': 'No photos yet. Click "Add Photo" to upload one.',
      'gallery.photoNum': 'Photo #',

      'contact.title': 'Contact Section',
      'contact.subtitle': 'Email & social links',
      'contact.titleEn': 'Section Title (English)',
      'contact.titleZh': 'Section Title (中文)',
      'contact.email': 'Email',
      'contact.github': 'GitHub URL',
      'contact.linkedin': 'LinkedIn URL',
      'contact.twitter': 'Twitter URL (optional)',

      'widgets.title': 'Footer Widgets',
      'widgets.subtitle': 'Status, currently, quote',
      'widgets.statusEn': 'Status (English)',
      'widgets.statusZh': 'Status (中文)',
      'widgets.readingEn': 'Currently Reading (English)',
      'widgets.readingZh': '在读 (中文)',
      'widgets.listeningEn': 'Currently Listening (English)',
      'widgets.listeningZh': '在听 (中文)',
      'widgets.quoteTextEn': 'Quote Text (English)',
      'widgets.quoteTextZh': '引用文字 (中文)',
      'widgets.quoteAuthorEn': 'Quote Author (English)',
      'widgets.quoteAuthorZh': '引用作者 (中文)',

      'password.title': 'Change Password',
      'password.subtitle': 'Update your admin password',
      'password.label': 'New Password',
      'password.placeholder': 'At least 4 characters',
      'password.btn': 'Change Password',
      'password.note': 'Note: For demo purposes, password resets when the server restarts. Update ADMIN_PASSWORD_HASH in server.js for a permanent change.',

      'save': 'Save Changes',
      'saved': 'Content saved successfully',
      'saveFailed': 'Failed to save',
      'uploaded': 'Image uploaded',
      'uploadFailed': 'Upload failed',
      'passwordUpdated': 'Password updated',
      'passwordTooShort': 'Password must be at least 4 characters',
      'networkError': 'Network error',
    },
    zh: {
      'panel.title': '作品集管理后台',
      'panel.viewSite': '查看网站 ↗',
      'panel.logout': '退出登录',
      'nav.hero': '首页',
      'nav.about': '关于',
      'nav.projects': '项目',
      'nav.gallery': '摄影',
      'nav.contact': '联系',
      'nav.widgets': '小插件',
      'nav.password': '密码',

      'hero.title': '首页区域',
      'hero.subtitle': '主要展示区域',
      'hero.name': '全名',
      'hero.greetingEn': '问候语 (英文)',
      'hero.greetingZh': '问候语 (中文)',
      'hero.taglineEn': '标签 (英文)',
      'hero.taglineZh': '标签 (中文)',
      'hero.avatar': '头像图片',
      'hero.noImage': '暂无图片',

      'about.title': '关于区域',
      'about.subtitle': '个人简介',
      'about.titleEn': '标题 (英文)',
      'about.titleZh': '标题 (中文)',
      'about.paraEn': '段落 (英文) — 每行一段',
      'about.paraZh': '段落 (中文) — 每行一段',

      'projects.title': '项目作品',
      'projects.subtitle': '作品展示',
      'projects.sectionTitleEn': '标题 (英文)',
      'projects.sectionTitleZh': '标题 (中文)',
      'projects.titleEn': '标题 (EN)',
      'projects.titleZh': '标题 (中文)',
      'projects.descEn': '描述 (EN)',
      'projects.descZh': '描述 (中文)',
      'projects.link': '链接URL',
      'projects.image': '图片',
      'projects.noImg': '暂无',
      'projects.add': '+ 添加项目',
      'projects.remove': '删除',
      'projects.noProjects': '暂无项目，点击"+ 添加项目"创建一个。',
      'projects.projectNum': '项目 #',
      'projects.learnMoreEn': '了解更多 →',
      'projects.learnMoreZh': '了解更多 →',

      'gallery.title': '摄影作品',
      'gallery.subtitle': '照片展示与灯箱',
      'gallery.sectionTitleEn': '标题 (英文)',
      'gallery.sectionTitleZh': '标题 (中文)',
      'gallery.captionEn': '说明 (英文)',
      'gallery.captionZh': '说明 (中文)',
      'gallery.image': '照片',
      'gallery.noImg': '暂无',
      'gallery.add': '+ 添加照片',
      'gallery.remove': '删除',
      'gallery.noPhotos': '暂无照片，点击"+ 添加照片"上传。',
      'gallery.photoNum': '照片 #',

      'contact.title': '联系方式',
      'contact.subtitle': '邮箱与社交链接',
      'contact.titleEn': '标题 (英文)',
      'contact.titleZh': '标题 (中文)',
      'contact.email': '邮箱',
      'contact.github': 'GitHub 链接',
      'contact.linkedin': 'LinkedIn 链接',
      'contact.twitter': 'Twitter 链接 (可选)',

      'widgets.title': '页尾小插件',
      'widgets.subtitle': '状态、正在、引用',
      'widgets.statusEn': '状态 (英文)',
      'widgets.statusZh': '状态 (中文)',
      'widgets.readingEn': '正在读 (英文)',
      'widgets.readingZh': '正在读 (中文)',
      'widgets.listeningEn': '正在听 (英文)',
      'widgets.listeningZh': '正在听 (中文)',
      'widgets.quoteTextEn': '引用文字 (英文)',
      'widgets.quoteTextZh': '引用文字 (中文)',
      'widgets.quoteAuthorEn': '引用作者 (英文)',
      'widgets.quoteAuthorZh': '引用作者 (中文)',

      'password.title': '修改密码',
      'password.subtitle': '更新管理员密码',
      'password.label': '新密码',
      'password.placeholder': '至少4个字符',
      'password.btn': '修改密码',
      'password.note': '注意：演示模式下，服务器重启后密码会重置。如需永久修改，请编辑 server.js 中的 ADMIN_PASSWORD_HASH。',

      'save': '保存修改',
      'saved': '内容已保存',
      'saveFailed': '保存失败',
      'uploaded': '图片已上传',
      'uploadFailed': '上传失败',
      'passwordUpdated': '密码已更新',
      'passwordTooShort': '密码至少需要4个字符',
      'networkError': '网络错误',
    }
  };

  function al(key) {
    return (adminStrings[adminLang.current] && adminStrings[adminLang.current][key]) || key;
  }

  function applyAdminLang() {
    document.querySelectorAll('[data-admin-lang]').forEach(el => {
      const key = el.getAttribute('data-admin-lang');
      el.textContent = al(key);
    });
    // Re-render current section
    const hash = location.hash.replace('#section-', '');
    if (hash && renderers[hash]) renderers[hash]();
  }

  document.getElementById('adminLangBtn').addEventListener('click', () => {
    adminLang.current = adminLang.current === 'en' ? 'zh' : 'en';
    localStorage.setItem('admin-lang', adminLang.current);
    document.getElementById('adminLangBtn').textContent = adminLang.current === 'zh' ? 'EN/中' : '中/EN';
    applyAdminLang();
  });
  // Init button text
  document.getElementById('adminLangBtn').textContent = adminLang.current === 'zh' ? 'EN/中' : '中/EN';

  // ── State ──────────────────────────────────────────────────────────
  let content = {};
  let dirty = false;

  try {
    const res = await fetch('/api/content');
    content = await res.json();
    // Ensure nested objects exist
    if (!content.gallery) content.gallery = { title_en: 'Photography', title_zh: '摄影作品', photos: [] };
    if (!content.gallery.photos) content.gallery.photos = [];
    if (!content.widgets) content.widgets = {};
  } catch (e) {
    showToast('Failed to load content', 'error');
    return;
  }

  // ── Toast ──────────────────────────────────────────────────────────
  function showToast(msg, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.className = 'toast toast--' + type + ' toast--show';
    clearTimeout(toast._timeout);
    toast._timeout = setTimeout(() => { toast.className = 'toast'; }, 2800);
  }

  // ── Save ───────────────────────────────────────────────────────────
  async function saveContent() {
    try {
      const res = await fetch('/api/content', {
        method: 'PUT', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(content)
      });
      if (!res.ok) throw new Error('Save failed');
      showToast(al('saved'));
      dirty = false;
    } catch (e) {
      showToast(al('saveFailed') + ': ' + e.message, 'error');
    }
  }

  // ── Upload ─────────────────────────────────────────────────────────
  async function uploadImage(file, targetInput) {
    const formData = new FormData();
    formData.append('image', file);
    try {
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      const data = await res.json();
      if (data.success && data.url) {
        targetInput.value = data.url;
        const preview = targetInput.parentElement.querySelector('img');
        if (preview) preview.src = data.url;
        showToast(al('uploaded'));
        dirty = true;
      }
    } catch (e) {
      showToast(al('uploadFailed'), 'error');
    }
  }

  function bindInput(container, selector, setter) {
    const el = container.querySelector(selector);
    if (!el) return;
    el.addEventListener('input', () => { setter(el.value); dirty = true; });
  }

  // ── Section: Hero ──────────────────────────────────────────────────
  function renderHero() {
    const h = content.hero || {};
    document.getElementById('mainContent').innerHTML = panelWrap(al('hero.title'), al('hero.subtitle'), `
      <div class="form-group"><label>${al('hero.name')}</label><input type="text" id="f-name" value="${esc(h.name || '')}"></div>
      <div class="form-row">
        <div class="form-group"><label>${al('hero.greetingEn')}</label><input type="text" id="f-greeting-en" value="${esc(h.greeting_en || '')}"></div>
        <div class="form-group"><label>${al('hero.greetingZh')}</label><input type="text" id="f-greeting-zh" value="${esc(h.greeting_zh || '')}"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>${al('hero.taglineEn')}</label><input type="text" id="f-tagline-en" value="${esc(h.tagline_en || '')}"></div>
        <div class="form-group"><label>${al('hero.taglineZh')}</label><input type="text" id="f-tagline-zh" value="${esc(h.tagline_zh || '')}"></div>
      </div>
      <div class="form-group"><label>${al('hero.avatar')}</label>
        <div class="image-upload">
          ${h.avatar ? `<img src="${h.avatar}" alt="avatar">` : `<div class="image-upload__placeholder">${al('hero.noImage')}</div>`}
          <div><input type="hidden" id="f-avatar" value="${esc(h.avatar || '')}"><input type="file" accept="image/*" data-target="f-avatar" style="font-size:0.85rem"></div>
        </div>
      </div>
    `);

    bindInputs(null, {
      '#f-name': v => { content.hero.name = v; },
      '#f-greeting-en': v => { content.hero.greeting_en = v; },
      '#f-greeting-zh': v => { content.hero.greeting_zh = v; },
      '#f-tagline-en': v => { content.hero.tagline_en = v; },
      '#f-tagline-zh': v => { content.hero.tagline_zh = v; },
      '#f-avatar': v => { content.hero.avatar = v; }
    });

    document.querySelector('input[type="file"]').addEventListener('change', function () {
      if (this.files[0]) uploadImage(this.files[0], document.getElementById('f-avatar'));
    });
  }

  // ── Section: About ─────────────────────────────────────────────────
  function renderAbout() {
    const a = content.about || {};
    document.getElementById('mainContent').innerHTML = panelWrap(al('about.title'), al('about.subtitle'), `
      <div class="form-row">
        <div class="form-group"><label>${al('about.titleEn')}</label><input type="text" id="f-atitle-en" value="${esc(a.title_en || '')}"></div>
        <div class="form-group"><label>${al('about.titleZh')}</label><input type="text" id="f-atitle-zh" value="${esc(a.title_zh || '')}"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>${al('about.paraEn')}</label><textarea id="f-apara-en" rows="6">${esc((a.paragraphs_en || []).join('\n'))}</textarea></div>
        <div class="form-group"><label>${al('about.paraZh')}</label><textarea id="f-apara-zh" rows="6">${esc((a.paragraphs_zh || []).join('\n'))}</textarea></div>
      </div>
    `);
    bindInputs(null, {
      '#f-atitle-en': v => { content.about.title_en = v; },
      '#f-atitle-zh': v => { content.about.title_zh = v; },
      '#f-apara-en': v => { content.about.paragraphs_en = v.split('\n').filter(l => l.trim()); },
      '#f-apara-zh': v => { content.about.paragraphs_zh = v.split('\n').filter(l => l.trim()); }
    });
  }

  // ── Section: Projects ──────────────────────────────────────────────
  function renderProjects() {
    const p = content.projects || {};
    const items = p.items || [];
    let itemsHTML = items.map((item, i) => projectItemHTML(item, i)).join('');

    document.getElementById('mainContent').innerHTML = panelWrap(al('projects.title'), al('projects.subtitle'), `
      <div class="form-row">
        <div class="form-group"><label>${al('projects.sectionTitleEn')}</label><input type="text" id="f-ptitle-en" value="${esc(p.title_en || '')}"></div>
        <div class="form-group"><label>${al('projects.sectionTitleZh')}</label><input type="text" id="f-ptitle-zh" value="${esc(p.title_zh || '')}"></div>
      </div>
      <div id="projectsList">${itemsHTML || `<p style="color:var(--text-secondary);font-size:0.9rem">${al('projects.noProjects')}</p>`}</div>
    `, `
      <button class="btn btn--outline btn--sm" id="addProjBtn">${al('projects.add')}</button>
    `);

    bindInputs(null, {
      '#f-ptitle-en': v => { content.projects.title_en = v; },
      '#f-ptitle-zh': v => { content.projects.title_zh = v; }
    });

    document.getElementById('mainContent').addEventListener('input', e => {
      if (e.target.closest('.project-item')) syncProjects();
    });
    document.getElementById('mainContent').addEventListener('click', e => {
      if (e.target.classList.contains('remove-proj-btn')) {
        e.target.closest('.project-item').remove();
        syncProjects();
        if (!document.querySelectorAll('.project-item').length) {
          document.getElementById('projectsList').innerHTML = `<p style="color:var(--text-secondary);font-size:0.9rem">${al('projects.noProjects')}</p>`;
        }
      }
    });
    document.getElementById('addProjBtn').addEventListener('click', addProject);
    document.querySelectorAll('.project-item input[type="file"]').forEach(bindFileUpload);
  }

  function projectItemHTML(item, i) {
    return `
      <div class="project-item" data-index="${i}">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.75rem">
          <strong style="font-size:0.9rem">${al('projects.projectNum')}${i + 1}</strong>
          <button class="btn btn--danger btn--sm remove-proj-btn">${al('projects.remove')}</button>
        </div>
        <div class="form-row">
          <div class="form-group"><label>${al('projects.titleEn')}</label><input type="text" class="proj-title-en" value="${esc(item.title_en || '')}"></div>
          <div class="form-group"><label>${al('projects.titleZh')}</label><input type="text" class="proj-title-zh" value="${esc(item.title_zh || '')}"></div>
        </div>
        <div class="form-row">
          <div class="form-group"><label>${al('projects.descEn')}</label><textarea class="proj-desc-en" rows="2">${esc(item.desc_en || '')}</textarea></div>
          <div class="form-group"><label>${al('projects.descZh')}</label><textarea class="proj-desc-zh" rows="2">${esc(item.desc_zh || '')}</textarea></div>
        </div>
        <div class="form-row">
          <div class="form-group"><label>${al('projects.link')}</label><input type="text" class="proj-link" value="${esc(item.link || '')}"></div>
          <div class="form-group"><label>${al('projects.image')}</label>
            <div class="image-upload">
              ${item.image ? `<img src="${item.image}" alt="">` : `<div class="image-upload__placeholder">${al('projects.noImg')}</div>`}
              <div><input type="hidden" class="proj-image" value="${esc(item.image || '')}"><input type="file" accept="image/*" style="font-size:0.85rem"></div>
            </div>
          </div>
        </div>
      </div>`;
  }

  function syncProjects() {
    content.projects.items = Array.from(document.querySelectorAll('.project-item')).map(el => ({
      title_en: el.querySelector('.proj-title-en')?.value || '',
      title_zh: el.querySelector('.proj-title-zh')?.value || '',
      desc_en: el.querySelector('.proj-desc-en')?.value || '',
      desc_zh: el.querySelector('.proj-desc-zh')?.value || '',
      link: el.querySelector('.proj-link')?.value || '',
      image: el.querySelector('.proj-image')?.value || ''
    }));
    dirty = true;
  }

  function addProject() {
    const list = document.getElementById('projectsList');
    const noMsg = list.querySelector('p');
    if (noMsg) noMsg.remove();
    const idx = document.querySelectorAll('.project-item').length;
    const div = document.createElement('div');
    div.className = 'project-item';
    div.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.75rem">
        <strong style="font-size:0.9rem">${al('projects.projectNum')}${idx + 1}</strong>
        <button class="btn btn--danger btn--sm remove-proj-btn">${al('projects.remove')}</button>
      </div>
      <div class="form-row">
        <div class="form-group"><label>${al('projects.titleEn')}</label><input type="text" class="proj-title-en"></div>
        <div class="form-group"><label>${al('projects.titleZh')}</label><input type="text" class="proj-title-zh"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>${al('projects.descEn')}</label><textarea class="proj-desc-en" rows="2"></textarea></div>
        <div class="form-group"><label>${al('projects.descZh')}</label><textarea class="proj-desc-zh" rows="2"></textarea></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>${al('projects.link')}</label><input type="text" class="proj-link"></div>
        <div class="form-group"><label>${al('projects.image')}</label>
          <div class="image-upload">
            <div class="image-upload__placeholder">${al('projects.noImg')}</div>
            <div><input type="hidden" class="proj-image"><input type="file" accept="image/*" style="font-size:0.85rem"></div>
          </div>
        </div>
      </div>`;
    list.appendChild(div);
    syncProjects();
    div.querySelector('input[type="file"]').addEventListener('change', function () {
      if (this.files[0]) uploadImage(this.files[0], div.querySelector('.proj-image'));
    });
  }

  function bindFileUpload(input) {
    input.addEventListener('change', function () {
      const hidden = this.closest('.project-item, .photo-item').querySelector('input[type="hidden"]');
      if (this.files[0]) uploadImage(this.files[0], hidden);
    });
  }

  // ── Section: Photography Gallery ──────────────────────────────────
  function renderGallery() {
    const g = content.gallery || {};
    const photos = g.photos || [];
    let photosHTML = photos.map((photo, i) => photoItemHTML(photo, i)).join('');

    document.getElementById('mainContent').innerHTML = panelWrap(al('gallery.title'), al('gallery.subtitle'), `
      <div class="form-row">
        <div class="form-group"><label>${al('gallery.sectionTitleEn')}</label><input type="text" id="f-gtitle-en" value="${esc(g.title_en || '')}"></div>
        <div class="form-group"><label>${al('gallery.sectionTitleZh')}</label><input type="text" id="f-gtitle-zh" value="${esc(g.title_zh || '')}"></div>
      </div>
      <div id="photosList">${photosHTML || `<p style="color:var(--text-secondary);font-size:0.9rem">${al('gallery.noPhotos')}</p>`}</div>
    `, `
      <button class="btn btn--outline btn--sm" id="addPhotoBtn">${al('gallery.add')}</button>
    `);

    bindInputs(null, {
      '#f-gtitle-en': v => { content.gallery.title_en = v; },
      '#f-gtitle-zh': v => { content.gallery.title_zh = v; }
    });

    document.getElementById('mainContent').addEventListener('input', e => {
      if (e.target.closest('.photo-item')) syncPhotos();
    });
    document.getElementById('mainContent').addEventListener('click', e => {
      if (e.target.classList.contains('remove-photo-btn')) {
        e.target.closest('.photo-item').remove();
        syncPhotos();
        if (!document.querySelectorAll('.photo-item').length) {
          document.getElementById('photosList').innerHTML = `<p style="color:var(--text-secondary);font-size:0.9rem">${al('gallery.noPhotos')}</p>`;
        }
      }
    });
    document.getElementById('addPhotoBtn').addEventListener('click', addPhoto);
    document.querySelectorAll('.photo-item input[type="file"]').forEach(bindFileUpload);
  }

  function photoItemHTML(photo, i) {
    return `
      <div class="photo-item" data-index="${i}">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.75rem">
          <strong style="font-size:0.9rem">${al('gallery.photoNum')}${i + 1}</strong>
          <button class="btn btn--danger btn--sm remove-photo-btn">${al('gallery.remove')}</button>
        </div>
        <div class="form-row">
          <div class="form-group"><label>${al('gallery.captionEn')}</label><input type="text" class="photo-cap-en" value="${esc(photo.caption_en || '')}"></div>
          <div class="form-group"><label>${al('gallery.captionZh')}</label><input type="text" class="photo-cap-zh" value="${esc(photo.caption_zh || '')}"></div>
        </div>
        <div class="form-group"><label>${al('gallery.image')}</label>
          <div class="image-upload">
            ${photo.url ? `<img src="${photo.url}" alt="">` : `<div class="image-upload__placeholder">${al('gallery.noImg')}</div>`}
            <div><input type="hidden" class="photo-url" value="${esc(photo.url || '')}"><input type="file" accept="image/*" style="font-size:0.85rem"></div>
          </div>
        </div>
      </div>`;
  }

  function syncPhotos() {
    content.gallery.photos = Array.from(document.querySelectorAll('.photo-item')).map(el => ({
      url: el.querySelector('.photo-url')?.value || '',
      caption_en: el.querySelector('.photo-cap-en')?.value || '',
      caption_zh: el.querySelector('.photo-cap-zh')?.value || ''
    }));
    dirty = true;
  }

  function addPhoto() {
    const list = document.getElementById('photosList');
    const noMsg = list.querySelector('p');
    if (noMsg) noMsg.remove();
    const idx = document.querySelectorAll('.photo-item').length;
    const div = document.createElement('div');
    div.className = 'photo-item';
    div.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.75rem">
        <strong style="font-size:0.9rem">${al('gallery.photoNum')}${idx + 1}</strong>
        <button class="btn btn--danger btn--sm remove-photo-btn">${al('gallery.remove')}</button>
      </div>
      <div class="form-row">
        <div class="form-group"><label>${al('gallery.captionEn')}</label><input type="text" class="photo-cap-en"></div>
        <div class="form-group"><label>${al('gallery.captionZh')}</label><input type="text" class="photo-cap-zh"></div>
      </div>
      <div class="form-group"><label>${al('gallery.image')}</label>
        <div class="image-upload">
          <div class="image-upload__placeholder">${al('gallery.noImg')}</div>
          <div><input type="hidden" class="photo-url"><input type="file" accept="image/*" style="font-size:0.85rem"></div>
        </div>
      </div>`;
    list.appendChild(div);
    syncPhotos();
    div.querySelector('input[type="file"]').addEventListener('change', function () {
      if (this.files[0]) uploadImage(this.files[0], div.querySelector('.photo-url'));
    });
  }

  // ── Section: Contact ───────────────────────────────────────────────
  function renderContact() {
    const c = content.contact || {};
    document.getElementById('mainContent').innerHTML = panelWrap(al('contact.title'), al('contact.subtitle'), `
      <div class="form-row">
        <div class="form-group"><label>${al('contact.titleEn')}</label><input type="text" id="f-ctitle-en" value="${esc(c.title_en || '')}"></div>
        <div class="form-group"><label>${al('contact.titleZh')}</label><input type="text" id="f-ctitle-zh" value="${esc(c.title_zh || '')}"></div>
      </div>
      <div class="form-group"><label>${al('contact.email')}</label><input type="email" id="f-email" value="${esc(c.email || '')}"></div>
      <div class="form-row">
        <div class="form-group"><label>${al('contact.github')}</label><input type="url" id="f-github" value="${esc(c.github || '')}"></div>
        <div class="form-group"><label>${al('contact.linkedin')}</label><input type="url" id="f-linkedin" value="${esc(c.linkedin || '')}"></div>
      </div>
      <div class="form-group"><label>${al('contact.twitter')}</label><input type="url" id="f-twitter" value="${esc(c.twitter || '')}"></div>
    `);
    bindInputs(null, {
      '#f-ctitle-en': v => { content.contact.title_en = v; },
      '#f-ctitle-zh': v => { content.contact.title_zh = v; },
      '#f-email': v => { content.contact.email = v; },
      '#f-github': v => { content.contact.github = v; },
      '#f-linkedin': v => { content.contact.linkedin = v; },
      '#f-twitter': v => { content.contact.twitter = v; }
    });
  }

  // ── Section: Widgets ───────────────────────────────────────────────
  function renderWidgets() {
    const w = content.widgets || {};
    document.getElementById('mainContent').innerHTML = panelWrap(al('widgets.title'), al('widgets.subtitle'), `
      <div class="form-row">
        <div class="form-group"><label>${al('widgets.statusEn')}</label><input type="text" id="f-status-en" value="${esc(w.status_en || '')}"></div>
        <div class="form-group"><label>${al('widgets.statusZh')}</label><input type="text" id="f-status-zh" value="${esc(w.status_zh || '')}"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>${al('widgets.readingEn')}</label><input type="text" id="f-reading-en" value="${esc(w.currently_reading_en || '')}"></div>
        <div class="form-group"><label>${al('widgets.readingZh')}</label><input type="text" id="f-reading-zh" value="${esc(w.currently_reading_zh || '')}"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>${al('widgets.listeningEn')}</label><input type="text" id="f-listening-en" value="${esc(w.currently_listening_en || '')}"></div>
        <div class="form-group"><label>${al('widgets.listeningZh')}</label><input type="text" id="f-listening-zh" value="${esc(w.currently_listening_zh || '')}"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>${al('widgets.quoteTextEn')}</label><textarea id="f-quote-en" rows="2">${esc(w.quote_text_en || '')}</textarea></div>
        <div class="form-group"><label>${al('widgets.quoteTextZh')}</label><textarea id="f-quote-zh" rows="2">${esc(w.quote_text_zh || '')}</textarea></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>${al('widgets.quoteAuthorEn')}</label><input type="text" id="f-quoteauth-en" value="${esc(w.quote_author_en || '')}"></div>
        <div class="form-group"><label>${al('widgets.quoteAuthorZh')}</label><input type="text" id="f-quoteauth-zh" value="${esc(w.quote_author_zh || '')}"></div>
      </div>
    `);
    bindInputs(null, {
      '#f-status-en': v => { content.widgets.status_en = v; },
      '#f-status-zh': v => { content.widgets.status_zh = v; },
      '#f-reading-en': v => { content.widgets.currently_reading_en = v; },
      '#f-reading-zh': v => { content.widgets.currently_reading_zh = v; },
      '#f-listening-en': v => { content.widgets.currently_listening_en = v; },
      '#f-listening-zh': v => { content.widgets.currently_listening_zh = v; },
      '#f-quote-en': v => { content.widgets.quote_text_en = v; },
      '#f-quote-zh': v => { content.widgets.quote_text_zh = v; },
      '#f-quoteauth-en': v => { content.widgets.quote_author_en = v; },
      '#f-quoteauth-zh': v => { content.widgets.quote_author_zh = v; }
    });
  }

  // ── Section: Password ──────────────────────────────────────────────
  function renderPassword() {
    document.getElementById('mainContent').innerHTML = panelWrap(al('password.title'), al('password.subtitle'), `
      <div class="form-group"><label>${al('password.label')}</label><input type="password" id="f-newpass" placeholder="${al('password.placeholder')}"></div>
      <button class="btn btn--primary btn--sm" id="changePassBtn">${al('password.btn')}</button>
      <p style="font-size:0.8rem;color:var(--text-secondary);margin-top:0.75rem">${al('password.note')}</p>
    `);
    document.getElementById('changePassBtn').addEventListener('click', async () => {
      const newPass = document.getElementById('f-newpass').value;
      if (!newPass || newPass.length < 4) { showToast(al('passwordTooShort'), 'error'); return; }
      try {
        const res = await fetch('/api/change-password', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ newPassword: newPass }) });
        const data = await res.json();
        if (data.success) showToast(al('passwordUpdated'));
        else showToast(data.error || 'Failed', 'error');
      } catch (e) { showToast(al('networkError'), 'error'); }
    });
  }

  // ── Panel wrapper helper ───────────────────────────────────────────
  function panelWrap(title, subtitle, bodyHTML, extraBtn = '') {
    return `
      <div class="panel">
        <div class="panel__header">
          <div><div class="panel__title">${title}</div><div class="panel__subtitle">${subtitle}</div></div>
          <div style="display:flex;gap:0.5rem">${extraBtn}<button class="btn btn--primary btn--sm save-btn">${al('save')}</button></div>
        </div>
        ${bodyHTML}
      </div>`;
  }

  function bindInputs(container, map) {
    const ctx = container || document.getElementById('mainContent');
    Object.entries(map).forEach(([sel, fn]) => {
      const el = ctx.querySelector(sel);
      if (el) el.addEventListener('input', () => { fn(el.value); dirty = true; });
    });
    // Save button
    const saveBtn = ctx.querySelector('.save-btn');
    if (saveBtn) saveBtn.addEventListener('click', saveContent);
    // Ctrl+S
    ctx.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') { e.preventDefault(); if (dirty) saveContent(); }
    });
  }

  // ── Navigation ─────────────────────────────────────────────────────
  const renderers = { hero: renderHero, about: renderAbout, projects: renderProjects, gallery: renderGallery, contact: renderContact, widgets: renderWidgets, password: renderPassword };

  function navigateTo(section) {
    document.querySelectorAll('.sidebar__nav a').forEach(a => {
      a.classList.toggle('active', a.dataset.section === section);
    });
    if (renderers[section]) renderers[section]();
    history.replaceState(null, '', '#section-' + section);
  }

  document.querySelector('.sidebar__nav').addEventListener('click', e => {
    const a = e.target.closest('a');
    if (!a) return;
    e.preventDefault();
    navigateTo(a.dataset.section);
  });

  // ── Logout ─────────────────────────────────────────────────────────
  document.getElementById('logoutBtn').addEventListener('click', async () => {
    await fetch('/api/logout', { method: 'POST' });
    location.href = '/admin/';
  });

  // ── Unsaved warning ────────────────────────────────────────────────
  window.addEventListener('beforeunload', e => { if (dirty) { e.preventDefault(); e.returnValue = ''; } });

  // ── Global Ctrl+S ──────────────────────────────────────────────────
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key === 's') { e.preventDefault(); if (dirty) saveContent(); }
  });

  // ── Start ──────────────────────────────────────────────────────────
  // Apply admin lang to static elements
  document.querySelectorAll('[data-admin-lang]').forEach(el => {
    const key = el.getAttribute('data-admin-lang');
    if (el.tagName === 'A' || el.tagName === 'BUTTON' || el.tagName === 'SPAN') {
      el.textContent = al(key);
    }
  });

  const hash = location.hash.replace('#section-', '');
  navigateTo(hash && renderers[hash] ? hash : 'hero');

})();

// ── Utility ───────────────────────────────────────────────────────────
function esc(str) {
  if (str == null) return '';
  return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
