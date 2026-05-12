const express = require('express');
const router = express.Router();
const { getDashboardStats, getTeamLeaves, getTeamEmployees } = require('../controllers/managerController');
const { verifyToken, checkRole } = require('../middleware/auth');

router.get('/dashboard', verifyToken, checkRole(['Manager', 'Admin']), getDashboardStats);
router.get('/leaves/:status', verifyToken, checkRole(['Manager', 'Admin']), getTeamLeaves);
router.get('/employees', verifyToken, checkRole(['Manager', 'Admin']), getTeamEmployees);

module.exports = router;
