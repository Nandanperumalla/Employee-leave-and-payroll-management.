const express = require('express');
const router = express.Router();
const { getDashboardStats } = require('../controllers/hrController');
const { verifyToken, checkRole } = require('../middleware/auth');

router.get('/dashboard', verifyToken, checkRole(['Admin', 'HR']), getDashboardStats);

module.exports = router;
