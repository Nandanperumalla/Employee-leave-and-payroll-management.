const express = require('express');
const router = express.Router();
const { applyLeave, getLeaveByEmployee, getAllLeaves, approveLeave, rejectLeave, cancelLeave } = require('../controllers/leaveController');
const { verifyToken, checkRole } = require('../middleware/auth');

router.post('/apply', verifyToken, applyLeave);
router.get('/:empId', verifyToken, getLeaveByEmployee);
router.get('/', verifyToken, checkRole(['Admin', 'Manager', 'HR']), getAllLeaves);
router.put('/approve/:id', verifyToken, checkRole(['Manager', 'Admin']), approveLeave);
router.put('/reject/:id', verifyToken, checkRole(['Manager', 'Admin']), rejectLeave);
router.delete('/cancel/:id', verifyToken, cancelLeave);

module.exports = router;
