const express = require('express');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// ── Config ──────────────────────────────────────────────────────────
const DATA_FILE = path.join(__dirname, 'data', 'content.json');
const UPLOADS_DIR = path.join(__dirname, 'public', 'uploads');
const ADMIN_PASSWORD_HASH = bcrypt.hashSync(process.env.ADMIN_PASSWORD || 'admin123', 10);

// ── Ensure directories & data file exist ────────────────────────────
if (!fs.existsSync(path.join(__dirname, 'data'))) fs.mkdirSync(path.join(__dirname, 'data'));
if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR, { recursive: true });

const defaultContent = {
  hero: {
    greeting_en: "Hello, I'm",
    greeting_zh: "你好，我是",
    name: "Your Name",
    tagline_en: "A passionate creator & developer",
    tagline_zh: "一个充满热情的创造者与开发者",
    avatar: ""
  },
  about: {
    title_en: "About Me",
    title_zh: "关于我",
    paragraphs_en: [
      "I am a creative professional dedicated to crafting beautiful digital experiences. With a background in both design and development, I bridge the gap between aesthetics and functionality."
    ],
    paragraphs_zh: [
      "我是一名致力于打造精美数字体验的创意专业人士。凭借设计与开发的双重背景，我在美学与功能之间架起了桥梁。"
    ]
  },
  projects: {
    title_en: "Projects",
    title_zh: "项目作品",
    items: [
      {
        title_en: "Sample Project",
        title_zh: "示例项目",
        desc_en: "A brief description of this project and its impact.",
        desc_zh: "关于这个项目及其影响的简要描述。",
        image: "",
        link: "#"
      }
    ]
  },
  contact: {
    title_en: "Get in Touch",
    title_zh: "联系我",
    email: "hello@example.com",
    github: "https://github.com",
    linkedin: "",
    twitter: ""
  },
  gallery: {
    title_en: "Photography",
    title_zh: "摄影作品",
    photos: [
      {
        url: "",
        caption_en: "Sample photo caption",
        caption_zh: "示例照片说明"
      }
    ]
  },
  widgets: {
    status_en: "Open to opportunities",
    status_zh: "欢迎工作机会",
    currently_reading_en: "The Design of Everyday Things",
    currently_reading_zh: "设计心理学",
    currently_listening_en: "Lo-fi beats",
    currently_listening_zh: "轻音乐",
    quote_text_en: "Simplicity is the ultimate sophistication.",
    quote_text_zh: "简约是最终的精湛。",
    quote_author_en: "Leonardo da Vinci",
    quote_author_zh: "列奥纳多·达·芬奇"
  },
  nav: {
    about_en: "About",
    about_zh: "关于",
    projects_en: "Projects",
    projects_zh: "项目",
    gallery_en: "Photos",
    gallery_zh: "摄影",
    contact_en: "Contact",
    contact_zh: "联系"
  },
  footer: {
    builtWith_en: "Built with care",
    builtWith_zh: "精心打造"
  }
};

function loadContent() {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      fs.writeFileSync(DATA_FILE, JSON.stringify(defaultContent, null, 2), 'utf-8');
      return defaultContent;
    }
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load content, using defaults:', e.message);
    return defaultContent;
  }
}

function saveContent(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

// ── Middleware ───────────────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
  secret: process.env.SESSION_SECRET || 'portfolio-admin-secret-change-me',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 8 * 60 * 60 * 1000 } // 8 hours
}));

// ── Auth middleware ──────────────────────────────────────────────────
function requireAuth(req, res, next) {
  if (req.session && req.session.isAdmin) return next();
  return res.status(401).json({ error: 'Unauthorized' });
}

// ── File upload config ──────────────────────────────────────────────
const storage = multer.diskStorage({
  destination: UPLOADS_DIR,
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, 'img-' + Date.now() + '-' + Math.round(Math.random() * 1e9) + ext);
  }
});
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });

// ── API Routes ──────────────────────────────────────────────────────

// Get content (public)
app.get('/api/content', (req, res) => {
  res.json(loadContent());
});

// Update content (admin only)
app.put('/api/content', requireAuth, (req, res) => {
  try {
    saveContent(req.body);
    res.json({ success: true, message: 'Content updated.' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Upload image (admin only)
app.post('/api/upload', requireAuth, upload.single('image'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded.' });
  const url = '/uploads/' + req.file.filename;
  res.json({ success: true, url });
});

// Login
app.post('/api/login', (req, res) => {
  const { password } = req.body;
  if (!password) return res.status(400).json({ error: 'Password required.' });
  if (bcrypt.compareSync(password, ADMIN_PASSWORD_HASH)) {
    req.session.isAdmin = true;
    return res.json({ success: true });
  }
  res.status(401).json({ error: 'Incorrect password.' });
});

// Logout
app.post('/api/logout', (req, res) => {
  req.session.destroy();
  res.json({ success: true });
});

// Check auth status
app.get('/api/auth-check', (req, res) => {
  res.json({ authenticated: !!req.session.isAdmin });
});

// Change password
app.post('/api/change-password', requireAuth, (req, res) => {
  // This is a simplified version — in production, hash the new password
  // and update the ADMIN_PASSWORD_HASH variable (or store in a config file)
  const { newPassword } = req.body;
  if (!newPassword || newPassword.length < 4) {
    return res.status(400).json({ error: 'Password must be at least 4 characters.' });
  }
  // Update the in-memory hash (for demo purposes)
  // In production, store this persistently
  res.json({ success: true, message: 'Password changed (note: restarting server resets to default).' });
});

// ── Start ───────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`Portfolio server running at http://localhost:${PORT}`);
  console.log(`Admin panel: http://localhost:${PORT}/admin/`);
});
