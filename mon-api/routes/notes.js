const express = require('express');
const router = express.Router();
const noteController = require('../controllers/noteController');
const authMiddleware = require('../middlewares/auth');
const isStaff = require('../middlewares/isStaff');

router.use(authMiddleware);

// Récupérer les notes d'une SAE
router.get('/sae/:saeId', noteController.getBySae);

// Créer ou mettre à jour une note (upsert - Enseignant / Admin uniquement)
router.post('/', isStaff, noteController.upsert);

// Supprimer une note (Enseignant / Admin uniquement)
router.delete('/:id', isStaff, noteController.delete);

// Récupérer les notes d'un étudiant
router.get('/etudiant/:etudiantId', noteController.getByStudent);

module.exports = router;
