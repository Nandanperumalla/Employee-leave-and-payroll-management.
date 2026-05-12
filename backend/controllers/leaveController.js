const db = require('../config/db');

const applyLeave = async (req, res) => {
    try {
        // Can read from req.user if using token, or assume body has employee_id
        const employee_id = req.user.employeeId || req.body.employee_id;
        const { start_date, end_date, reason, leave_type } = req.body;
        
        const [result] = await db.query(
            "INSERT INTO Leave_Request (Leave_ID, Emp_ID, Leave_Type, Start_Date, End_Date, Leave_Status) VALUES (UUID(), ?, ?, ?, ?, 'Pending')",
            [employee_id, leave_type, start_date, end_date]
        );
        
        res.status(201).json({ message: 'Leave applied successfully', leaveId: result.insertId });
    } catch (err) {
        res.status(500).json({ error: 'Server error applying for leave' });
    }
};

const getLeaveByEmployee = async (req, res) => {
    try {
        const { empId } = req.params;
        const [rows] = await db.query('SELECT * FROM Leave_Request WHERE Emp_ID = ? ORDER BY Start_Date DESC', [empId]);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: 'Server error fetching leaves' });
    }
};

const getAllLeaves = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM Leave_Request ORDER BY Start_Date DESC');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: 'Server error fetching leaves' });
    }
};

const approveLeave = async (req, res) => {
    try {
        const { id } = req.params;
        const [result] = await db.query("UPDATE Leave_Request SET Leave_Status = 'Approved' WHERE Leave_ID = ?", [id]);
        if (result.affectedRows === 0) return res.status(404).json({ error: 'Leave request not found' });
        res.json({ message: 'Leave approved' });
    } catch (err) {
        res.status(500).json({ error: 'Server error processing leave' });
    }
};

const rejectLeave = async (req, res) => {
    try {
        const { id } = req.params;
        const [result] = await db.query("UPDATE Leave_Request SET Leave_Status = 'Rejected' WHERE Leave_ID = ?", [id]);
        if (result.affectedRows === 0) return res.status(404).json({ error: 'Leave request not found' });
        res.json({ message: 'Leave rejected' });
    } catch (err) {
        res.status(500).json({ error: 'Server error processing leave' });
    }
};

const cancelLeave = async (req, res) => {
    try {
        const { id } = req.params;
        // Optional: only allow canceling if Pending
        const [result] = await db.query("DELETE FROM Leave_Request WHERE Leave_ID = ? AND Leave_Status = 'Pending'", [id]);
        if (result.affectedRows === 0) return res.status(400).json({ error: 'Leave not found or already processed' });
        res.json({ message: 'Leave cancelled' });
    } catch (err) {
        res.status(500).json({ error: 'Server error cancelling leave' });
    }
};

module.exports = { applyLeave, getLeaveByEmployee, getAllLeaves, approveLeave, rejectLeave, cancelLeave };
