const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authMiddleware = require('../middlewares/auth');
const isAdmin = require('../middlewares/isAdmin');
const isStaff = require('../middlewares/isStaff');

// All user routes are protected
router.use(authMiddleware);

// User can modify their own profile (declared before /:id)
router.put('/profile/me', userController.updateMyProfile);

// Listing users requires staff permissions (Admin or Prof for SAE assignment)
router.get('/', isStaff, userController.getAll);
router.get('/:id', isStaff, userController.getOne);

// Only admins can modify users
router.post('/', isAdmin, userController.create);
router.put('/:id', isAdmin, userController.update);
router.delete('/:id', isAdmin, userController.delete);

module.exports = router;
