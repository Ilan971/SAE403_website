const express = require('express');
const path = require('node:path');
const logger = require('morgan');
const cors = require('cors');

const { securityHeaders, authRateLimiter } = require('./middlewares/security');
const indexRouter = require('./routes/index');
const usersRouter = require('./routes/users');
const authRouter = require('./routes/auth');
const saeRouter = require('./routes/sae');
const documentsRouter = require('./routes/documents');
const annoncesRouter = require('./routes/annonces');
const dashboardsRouter = require('./routes/dashboards');
const notesRouter = require('./routes/notes');

const app = express();

app.disable('x-powered-by');
app.use(securityHeaders);
app.use(logger('dev'));
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: false, limit: '100kb' }));

// Liste blanche CORS exacte (pas de startsWith('http://localhost') ni wildcard *.vercel.app)
const configuredOrigins = (process.env.FRONTEND_URL || 'http://localhost:4200,http://localhost:5173')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);
const LOCALHOST_ORIGIN_RE = /^http:\/\/(localhost|127\.0\.0\.1)(:\d{1,5})?$/;

app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    if (configuredOrigins.includes(origin) || LOCALHOST_ORIGIN_RE.test(origin)) {
      return callback(null, true);
    }
    return callback(new Error('Bloqué par CORS'), false);
  },
  methods: 'GET,POST,PUT,PATCH,DELETE,OPTIONS',
  allowedHeaders: 'Content-Type,Authorization'
}));

// Téléchargement sécurisé des uploads (empêche tout rendu HTML/SVG inline -> anti Stored XSS)
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads'), {
  setHeaders: (res) => {
    res.setHeader('Content-Disposition', 'attachment');
    res.setHeader('X-Content-Type-Options', 'nosniff');
  }
}));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/ping', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Je suis réveillé !' });
});

app.use('/', indexRouter);
app.use('/api/users', usersRouter);
app.use('/api/login', authRateLimiter);
app.use('/api/register', authRateLimiter);
app.use('/api', authRouter);
app.use('/api/sae', saeRouter);
app.use('/api/documents', documentsRouter);
app.use('/api/annonces', annoncesRouter);
app.use('/api/dashboard', dashboardsRouter);
app.use('/api/notes', notesRouter);

// Gestion propre des erreurs Multer / CORS sans fuite de stack trace
app.use((err, req, res, next) => {
  if (err && err.message === 'Bloqué par CORS') {
    return res.status(403).json({ message: 'Origine CORS non autorisée.' });
  }
  if (err && (err.name === 'MulterError' || err.message.startsWith('Format de fichier interdit'))) {
    return res.status(400).json({ message: err.message });
  }
  console.error('Unhandled API error:', err);
  return res.status(500).json({ message: 'Erreur interne du serveur.' });
});

module.exports = app;
