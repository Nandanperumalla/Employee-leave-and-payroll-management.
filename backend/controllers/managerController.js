const db = require('../config/db');

// Helper to reliably extract the Manager's Department
const getManagerDept = async (empId) => {
    if (!empId) return null;
    const [rows] = await db.query('SELECT Department FROM Employee WHERE Emp_ID = ?', [empId]);
    if (rows.length > 0) return rows[0].Department;
    return null;
};

const getDashboardStats = async (req, res) => {
    try {
        const empId = req.user.employeeId;
        const dept = await getManagerDept(empId);
        if (!dept) return res.status(403).json({ error: 'Manager account is not cleanly linked to a Department.' });

        // Build stats limited strictly to this department
        const [leaves] = await db.query(`
            SELECT l.Leave_Status, l.Start_Date, l.End_Date 
            FROM Leave_Request l 
            JOIN Employee e ON l.Emp_ID = e.Emp_ID 
            WHERE e.Department = ?`, 
        [dept]);

        let pending = 0, approved = 0, rejected = 0, onLeaveToday = 0;
        const today = new Date();

        leaves.forEach(l => {
            if (l.Leave_Status === 'Pending') pending++;
            else if (l.Leave_Status === 'Approved') {
                approved++;
                const st = new Date(l.Start_Date);
                const en = new Date(l.End_Date);
                if (today >= st && today <= en) onLeaveToday++;
            }
            else if (l.Leave_Status === 'Rejected') rejected++;
        });

        res.json({ pending, approved, rejected, onLeaveToday });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error loading manager stats' });
    }
};

const getTeamLeaves = async (req, res) => {
    try {
        const { status } = req.params; // 'pending' or 'history'
        const dept = await getManagerDept(req.user.employeeId);
        
        let query = `
            SELECT l.*, e.Name, e.Department 
            FROM Leave_Request l 
            JOIN Employee e ON l.Emp_ID = e.Emp_ID 
            WHERE e.Department = ?
        `;
        
        if (status === 'pending') {
            query += ` AND l.Leave_Status = 'Pending'`;
        } else {
            query += ` AND l.Leave_Status != 'Pending'`;
        }
        
        query += ` ORDER BY l.Start_Date DESC`;

        const [rows] = await db.query(query, [dept]);
        res.json(rows);
    } catch(err) {
        res.status(500).json({ error: 'Server error loading team leaves' });
    }
};

const getTeamEmployees = async (req, res) => {
    try {
        const dept = await getManagerDept(req.user.employeeId);
        const [rows] = await db.query(`SELECT * FROM Employee WHERE Department = ?`, [dept]);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: 'Server error loading team members' });
    }
};

module.exports = { getDashboardStats, getTeamLeaves, getTeamEmployees };
