const db = require('../config/db');

const getDashboardStats = async (req, res) => {
    try {
        const [empRows] = await db.query('SELECT COUNT(*) as count FROM Employee');
        
        // Ensure month matches current payload
        const [payrollRows] = await db.query('SELECT COUNT(*) as count FROM Payslip WHERE Month = MONTH(NOW()) AND Year = YEAR(NOW())');
        
        const [totalPayslips] = await db.query('SELECT COUNT(*) as count FROM Payslip');
        
        res.json({
            totalEmployees: empRows[0].count,
            payrollProcessed: payrollRows[0].count,
            payslipsGenerated: totalPayslips[0].count,
            pendingPayrollTasks: Math.max(0, empRows[0].count - payrollRows[0].count)
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error fetching HR dashboard stats' });
    }
};

module.exports = { getDashboardStats };
