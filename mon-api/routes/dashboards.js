const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');
const authMiddleware = require('../middlewares/auth');
const isStaff = require('../middlewares/isStaff');

router.use(authMiddleware);

router.get('/etudiant', dashboardController.getEtudiantDashboard);
router.get('/enseignant', isStaff, dashboardController.getEnseignantDashboard);

module.exports = router;
