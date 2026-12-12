const crypto = require('node:crypto');
const multer = require('multer');
const path = require('node:path');
const fs = require('node:fs');

const uploadDir = path.join(__dirname, '../public/uploads');

if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// Liste blanche stricte d'extensions & types MIME (bloque .html, .svg, .js, .php -> anti Stored XSS)
const ALLOWED_MIME_TO_EXT = new Map([
    ['application/pdf', '.pdf'],
    ['image/png', '.png'],
    ['image/jpeg', '.jpg'],
    ['image/webp', '.webp'],
    ['application/zip', '.zip'],
    ['application/x-zip-compressed', '.zip'],
    ['application/vnd.openxmlformats-officedocument.wordprocessingml.document', '.docx'],
    ['application/vnd.openxmlformats-officedocument.presentationml.presentation', '.pptx'],
    ['text/plain', '.txt'],
    ['text/csv', '.csv'],
]);

const ALLOWED_EXTENSIONS = new Set([
    '.pdf', '.png', '.jpg', '.jpeg', '.webp', '.zip', '.docx', '.pptx', '.txt', '.csv'
]);

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        const safeExt = ALLOWED_MIME_TO_EXT.get(file.mimetype);
        if (!safeExt) {
            return cb(new Error('Type de fichier non autorisé.'));
        }
        const randomName = `${Date.now()}-${crypto.randomBytes(12).toString('hex')}${safeExt}`;
        cb(null, randomName);
    }
});

function fileFilter(req, file, cb) {
    const ext = path.extname(file.originalname || '').toLowerCase();
    if (!ALLOWED_MIME_TO_EXT.has(file.mimetype) || !ALLOWED_EXTENSIONS.has(ext)) {
        return cb(new Error('Format de fichier interdit. Formats autorisés : PDF, images (PNG/JPG/WEBP), ZIP, DOCX, PPTX, TXT, CSV.'));
    }
    cb(null, true);
}

const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: 10 * 1024 * 1024, files: 1 } // 10 MB max, 1 fichier par requête
});

module.exports = upload;
