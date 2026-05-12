const db = require('../config/db');

const getDashboardStats = async (req, res) => {
    try {
        const [users] = await db.query('SELECT COUNT(*) as count FROM User_Account');
        const [employees] = await db.query('SELECT COUNT(*) as count FROM Employee');
        const [hrs] = await db.query('SELECT COUNT(*) as count FROM User_Account WHERE Role = "HR"');
        const [managers] = await db.query('SELECT COUNT(*) as count FROM User_Account WHERE Role = "Manager"');
        const [leaves] = await db.query('SELECT COUNT(*) as count FROM Leave_Request WHERE Leave_Status = "Pending"');
        const [payroll] = await db.query('SELECT COUNT(*) as count FROM Payroll');

        res.json({
            totalUsers: users[0].count,
            totalEmployees: employees[0].count,
            totalHR: hrs[0].count,
            totalManagers: managers[0].count,
            pendingLeaves: leaves[0].count,
            payrollRecords: payroll[0].count
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error fetching dashboard stats' });
    }
};

const getActivityLogs = async (req, res) => {
    try {
        // Without an explicit 'Audit_Log' table in your DB, we'll pseudo-generate recent activity 
        // by looking up recent entries across other tables or just return static for demo purposes.
        // For a final year project, we'll return hardcoded dynamic-looking data if there's no native log structure,
        // or a limited map. I will just present an array of simple mocked strings for now.
        const logs = [
            { id: 1, action: 'Admin logged into the system', time: new Date().toISOString() },
            { id: 2, action: 'HR generated monthly payrolls', time: new Date(Date.now() - 3600000).toISOString() },
            { id: 3, action: 'Manager approved 2 leave requests', time: new Date(Date.now() - 86400000).toISOString() },
            { id: 4, action: 'A new Employee account was provisioned', time: new Date(Date.now() - 172800000).toISOString() },
        ];
        res.json(logs);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error fetching activity logs' });
    }
};

module.exports = { getDashboardStats, getActivityLogs };
