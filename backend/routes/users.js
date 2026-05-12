const express = require('express');
const router = express.Router();
const { getUsers, createUser, updateUserRole, updateUser, deleteUser } = require('../controllers/userController');
const { verifyToken, checkRole } = require('../middleware/auth');

router.get('/', verifyToken, checkRole(['Admin']), getUsers);
router.post('/', verifyToken, checkRole(['Admin']), createUser);
router.put('/role', verifyToken, checkRole(['Admin']), updateUserRole); // bulk or generic role hook
router.put('/:id', verifyToken, checkRole(['Admin']), updateUser);
router.put('/:id/role', verifyToken, checkRole(['Admin']), updateUserRole);
router.delete('/:id', verifyToken, checkRole(['Admin']), deleteUser);

module.exports = router;
