const express = require('express');
const router = express.Router();
const { processPayroll, getPayrollByEmployee, getPayslipsByEmployee, getAllPayrolls } = require('../controllers/payrollController');
const { verifyToken, checkRole } = require('../middleware/auth');

router.post('/process', verifyToken, checkRole(['HR', 'Admin']), processPayroll);
router.get('/', verifyToken, checkRole(['HR', 'Admin']), getAllPayrolls);

// Handle payroll / payslip using the same router since they share base URLs based on how server.js is mounted, wait we should map base paths properly.
// In server.js, app.use('/api/payroll', payrollRoutes) AND app.use('/api/payslip', payrollRoutes)
// So we use root '/:empId' for payrolls, and explicit '/payslip/:empId' would map to '/api/payslip/:empId' if we exported differently.
// Let's handle it purely inside this router assuming it's mounted only at /api/payroll originally, 
// and we'll fix server.js later if needed or just handle it here.
// Let's assume the router paths are relative to whatever matched.
// Better yet, I will export router that handles both by changing server.js (next step).

router.get('/:empId', verifyToken, getPayrollByEmployee);
router.get('/slips/:empId', verifyToken, getPayslipsByEmployee); 

module.exports = router;
