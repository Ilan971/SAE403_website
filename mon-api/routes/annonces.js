const express = require('express');
const router = express.Router();
const annonceController = require('../controllers/annonceController');
const authMiddleware = require('../middlewares/auth');
const isStaff = require('../middlewares/isStaff');

router.use(authMiddleware);

router.get('/', annonceController.getAll);
router.get('/:id', annonceController.getOne);

router.post('/', isStaff, annonceController.create);
router.put('/:id', isStaff, annonceController.update);
router.delete('/:id', isStaff, annonceController.delete);

module.exports = router;
