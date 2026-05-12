const express = require('express');
const router = express.Router();
const { getDashboardStats, getActivityLogs } = require('../controllers/adminController');
const { verifyToken, checkRole } = require('../middleware/auth');

router.get('/dashboard', verifyToken, checkRole(['Admin']), getDashboardStats);
router.get('/activity', verifyToken, checkRole(['Admin']), getActivityLogs);

module.exports = router;
