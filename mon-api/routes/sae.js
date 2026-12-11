const express = require('express');
const router = express.Router();
const saeController = require('../controllers/saeController');
const authMiddleware = require('../middlewares/auth');
const isStaff = require('../middlewares/isStaff');

// Route publique (pas d'auth requise) pour la page d'accueil
router.get('/public', saeController.getPublic);

router.use(authMiddleware);

router.get('/', saeController.getAll);
router.get('/:id', saeController.getOne);

router.post('/', isStaff, saeController.create);
router.put('/:id', isStaff, saeController.update);
router.delete('/:id', isStaff, saeController.delete);

router.post('/:id/assign', isStaff, saeController.assignUsers);
router.delete('/:id/remove-user/:userId', isStaff, saeController.removeUser);

// Rendre la SAE publique/privée (dispo par authMiddleware -> rôle user/prof/admin)
router.patch('/:id/publish', saeController.togglePublish);

module.exports = router;
