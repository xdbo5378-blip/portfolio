/**
 * Simple i18n system for the portfolio.
 * Language: 'en' | 'zh'
 */
const I18n = (() => {
  const LS_KEY = 'portfolio-lang';
  let lang = localStorage.getItem(LS_KEY) || 'en';
  let content = null;

  // Local fallback strings for static UI elements not in content.json
  const fallbackUI = {
    en: {
      'nav.about': 'About',
      'nav.projects': 'Projects',
      'nav.gallery': 'Photos',
      'nav.contact': 'Contact',
      'footer.builtWith': 'Built with care'
    },
    zh: {
      'nav.about': '关于',
      'nav.projects': '项目',
      'nav.gallery': '摄影',
      'nav.contact': '联系',
      'footer.builtWith': '精心打造'
    }
  };

  function get(key) {
    if (content) {
      const parts = key.split('.');
      let val = content;
      for (const p of parts) {
        if (val == null) break;
        val = val[p];
      }
      if (typeof val === 'string') return val;

      // Try _en/_zh suffix
      const langKey = key + '_' + lang;
      let v2 = content;
      for (const p of langKey.split('.')) {
        if (v2 == null) break;
        v2 = v2[p];
      }
      if (typeof v2 === 'string') return v2;
    }
    return (fallbackUI[lang] && fallbackUI[lang][key]) || key;
  }

  function localeField(obj, baseKey) {
    if (!obj) return '';
    const key = baseKey + '_' + lang;
    return obj[key] || obj[baseKey + '_en'] || '';
  }

  function setLang(newLang) {
    lang = newLang;
    localStorage.setItem(LS_KEY, lang);
    document.body.classList.toggle('lang-zh', lang === 'zh');
    document.body.classList.toggle('lang-en', lang === 'en');
    updateToggleButton();
  }

  function getLang() { return lang; }
  function setContent(c) { content = c; }

  function updateToggleButton() {
    const btn = document.getElementById('langToggle');
    if (!btn) return;
    btn.className = 'lang-toggle lang-toggle--' + lang;
  }

  document.addEventListener('DOMContentLoaded', () => {
    setLang(lang);
  });

  return { get, localeField, setLang, getLang, setContent, updateToggleButton };
})();
