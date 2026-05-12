const db = require('../config/db');

const processPayroll = async (req, res) => {
    try {
        const { employee_id, allowance, deduction } = req.body;
        
        // fetch employee (just making sure they exist, assuming Basic_Salary isn't natively there so we take as input or 0)
        const [empRows] = await db.query('SELECT * FROM Employee WHERE Emp_ID = ?', [employee_id]);
        if (empRows.length === 0) return res.status(404).json({ error: 'Employee not found' });
        
        const basic_salary = parseFloat(empRows[0].basic_salary) || 0;
        const allw = parseFloat(allowance) || 0;
        const ded = parseFloat(deduction) || 0;
        const net_salary = basic_salary + allw - ded;
        
        // insert into Payroll table
        const [payResult] = await db.query(
            "INSERT INTO Payroll (Payroll_ID, Emp_ID, Basic_Salary, Allowance, Deduction, Net_Salary) VALUES (UUID(), ?, ?, ?, ?, ?)",
            [employee_id, basic_salary, allw, ded, net_salary]
        );
        
        // Assuming Payslip should be created too
        await db.query(
            "INSERT INTO Payslip (Payslip_ID, Emp_ID, Month, Year, Net_Salary) VALUES (UUID(), ?, MONTH(NOW()), YEAR(NOW()), ?)",
            [employee_id, net_salary]
        );
        
        res.status(201).json({ message: 'Payroll processed and payslip generated', payrollId: payResult.insertId });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error processing payroll' });
    }
};

const getPayrollByEmployee = async (req, res) => {
    try {
        const { empId } = req.params;
        const [rows] = await db.query('SELECT * FROM Payroll WHERE Emp_ID = ?', [empId]);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: 'Server error fetching payroll' });
    }
};

const getPayslipsByEmployee = async (req, res) => {
    try {
        const { empId } = req.params;
        // Join payslip with payroll info
        const query = `
            SELECT ps.id as payslip_id, ps.generate_date, p.* 
            FROM Payslip ps
            WHERE ps.Emp_ID = ?
        `;
        const [rows] = await db.query(query, [empId]);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: 'Server error fetching payslip' });
    }
};

const getAllPayrolls = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM Payroll');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: 'Server error fetching payrolls' });
    }
};

module.exports = { processPayroll, getPayrollByEmployee, getPayslipsByEmployee, getAllPayrolls };
