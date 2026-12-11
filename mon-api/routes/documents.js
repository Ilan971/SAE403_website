const express = require('express');
const router = express.Router();
const documentController = require('../controllers/documentController');
const authMiddleware = require('../middlewares/auth');
const isStaff = require('../middlewares/isStaff');
const upload = require('../middlewares/upload');

router.use(authMiddleware);

router.get('/', documentController.getAll);
router.get('/:id', documentController.getOne);

router.post('/', upload.single('fichier'), documentController.create);
router.put('/:id', isStaff, upload.single('fichier'), documentController.update);
router.delete('/:id', documentController.delete);

module.exports = router;
