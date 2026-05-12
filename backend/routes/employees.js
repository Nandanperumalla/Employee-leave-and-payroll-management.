const express = require('express');
const router = express.Router();
const { getEmployees, getEmployeeById, createEmployee, updateEmployee, deleteEmployee } = require('../controllers/employeeController');
const { verifyToken, checkRole } = require('../middleware/auth');

router.get('/', verifyToken, getEmployees);
router.get('/:id', verifyToken, getEmployeeById);
// Only HR or Admin can Create or Update employees usually, or Manager
router.post('/', verifyToken, checkRole(['Admin', 'HR']), createEmployee);
router.put('/:id', verifyToken, checkRole(['Admin', 'HR']), updateEmployee);
router.delete('/:id', verifyToken, checkRole(['Admin', 'HR']), deleteEmployee);

module.exports = router;
