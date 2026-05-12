const db = require('../config/db');

const getEmployees = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM Employee');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: 'Server error fetching employees' });
    }
};

const getEmployeeById = async (req, res) => {
    try {
        const { id } = req.params;
        const [rows] = await db.query('SELECT * FROM Employee WHERE Emp_ID = ?', [id]);
        if (rows.length === 0) {
            return res.status(404).json({ error: 'Employee not found' });
        }
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: 'Server error fetching employee' });
    }
};

const deleteEmployee = async (req, res) => {
    try {
        const { id } = req.params;
        const [result] = await db.query('DELETE FROM Employee WHERE Emp_ID = ?', [id]);
        if (result.affectedRows === 0) return res.status(404).json({ error: 'Employee not found' });
        res.json({ message: 'Employee deleted successfully' });
    } catch (err) {
        if (err.errno === 1451) {
            return res.status(400).json({ error: 'RESTRICTED: Cannot delete an employee with historical payroll or leave records.' });
        }
        res.status(500).json({ error: 'Server error deleting employee' });
    }
};

const createEmployee = async (req, res) => {
    try {
        const { first_name, last_name, email, phone, department_id, basic_salary } = req.body;
        const name = `${first_name} ${last_name}`;
        const [result] = await db.query(
            'INSERT INTO Employee (Emp_ID, Name, Email_ID, Mobile_No, Department) VALUES (UUID(), ?, ?, ?, ?)',
            [name, email, phone, department_id]
        );
        res.status(201).json({ message: 'Employee created', employeeId: result.insertId });
    } catch (err) {
        res.status(500).json({ error: 'Server error creating employee' });
    }
};

const updateEmployee = async (req, res) => {
    try {
        const { id } = req.params;
        const { first_name, last_name, email, phone, department_id, basic_salary } = req.body;
        const name = `${first_name} ${last_name}`;
        const [result] = await db.query(
            'UPDATE Employee SET Name = ?, Email_ID = ?, Mobile_No = ?, Department = ?, Basic_Salary = ? WHERE Emp_ID = ?',
            [name, email, phone, department_id, basic_salary, id]
        );
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Employee not found' });
        }
        
        res.json({ message: 'Employee updated successfully' });
    } catch (err) {
        res.status(500).json({ error: 'Server error updating employee' });
    }
};

module.exports = { getEmployees, getEmployeeById, createEmployee, updateEmployee, deleteEmployee };
