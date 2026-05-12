const express = require('express');
const router = express.Router();
const { getMyDashboard, getMyProfile, updateMyProfile } = require('../controllers/meController');
const { verifyToken } = require('../middleware/auth');

router.get('/dashboard', verifyToken, getMyDashboard);
router.get('/profile', verifyToken, getMyProfile);
router.put('/profile', verifyToken, updateMyProfile);

module.exports = router;
