const db = require('../config/db');

const getMyDashboard = async (req, res) => {
    try {
        const empId = req.user.employeeId;
        if (!empId) return res.status(403).json({ error: 'No employee ID bound to user account' });

        const [leaves] = await db.query('SELECT Leave_Status FROM Leave_Request WHERE Emp_ID = ?', [empId]);
        
        let pending = 0;
        let approved = 0;
        leaves.forEach(l => {
            if (l.Leave_Status === 'Pending') pending++;
            else if (l.Leave_Status === 'Approved') approved++;
        });

        // Get latest payslip
        const [payslip] = await db.query('SELECT Net_Salary FROM Payslip WHERE Emp_ID = ? ORDER BY Year DESC, Month DESC LIMIT 1', [empId]);
        const latestSalary = payslip.length > 0 ? payslip[0].Net_Salary : 0;

        res.json({
            leaveBalance: Math.max(0, 20 - approved), // Mocking base 20 day allocation
            pendingLeaves: pending,
            approvedLeaves: approved,
            latestSalary
        });
    } catch (err) {
        res.status(500).json({ error: 'Server error loading personal dashboard' });
    }
};

const getMyProfile = async (req, res) => {
    try {
        const empId = req.user.employeeId;
        const [rows] = await db.query('SELECT * FROM Employee WHERE Emp_ID = ?', [empId]);
        if (rows.length === 0) return res.status(404).json({ error: 'Employee profile not found' });
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: 'Server error loading profile' });
    }
};

const updateMyProfile = async (req, res) => {
    try {
        const empId = req.user.employeeId;
        const { Email_ID, Mobile_No, Address } = req.body;
        
        const [result] = await db.query(
            'UPDATE Employee SET Email_ID = ?, Mobile_No = ?, Address = ? WHERE Emp_ID = ?',
            [Email_ID, Mobile_No, Address, empId]
        );
        res.json({ message: 'Profile updated securely' });
    } catch (err) {
        res.status(500).json({ error: 'Server error updating profile' });
    }
};

module.exports = { getMyDashboard, getMyProfile, updateMyProfile };
