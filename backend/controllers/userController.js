const db = require('../config/db');

const getUsers = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT User_ID as id, Username as username, Role as role, Emp_ID as employee_id FROM User_Account');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: 'Server error fetching users' });
    }
};

const createUser = async (req, res) => {
    // Basic user creation (used by admin to provision someone, similar to register but enforced by auth)
    // Here we can forward to the same register logic but simplified
    try {
        const { username, password, role, employee_id } = req.body;
        const [result] = await db.query(
            'INSERT INTO User_Account (User_ID, Username, Password, Role, Emp_ID) VALUES (UUID(), ?, ?, ?, ?)',
            [username, password, role, employee_id || null]
        );
        res.status(201).json({ message: 'User created', userId: result.insertId });
    } catch (err) {
        console.error('CREATE USER ERROR:', err.message);
        res.status(500).json({ error: err.message });
    }
};

const updateUserRole = async (req, res) => {
    try {
        const { role } = req.body;
        // requirement says PUT /users/role, it might be meant as /users/:id/role
        const { id } = req.body; // or expect id in body? The requirement said PUT /users/role. I'll read id from body or adjust route.
        const targetId = req.params.id || req.body.id;
        
        const [result] = await db.query('UPDATE User_Account SET Role = ? WHERE User_ID = ?', [role, targetId]);
        if (result.affectedRows === 0) return res.status(404).json({ error: 'User not found' });
        
        res.json({ message: 'User role updated successfully' });
    } catch (err) {
        res.status(500).json({ error: 'Server error updating role' });
    }
};

const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { username, role, employee_id } = req.body;
        // Optionally update passwords here later if requested
        
        const [result] = await db.query(
            'UPDATE User_Account SET Username = ?, Role = ?, Emp_ID = ? WHERE User_ID = ?', 
            [username, role, employee_id || null, id]
        );
        if (result.affectedRows === 0) return res.status(404).json({ error: 'User not found' });
        
        res.json({ message: 'User updated successfully' });
    } catch (err) {
        res.status(500).json({ error: 'Server error updating user' });
    }
};

const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const [result] = await db.query('DELETE FROM User_Account WHERE User_ID = ?', [id]);
        if (result.affectedRows === 0) return res.status(404).json({ error: 'User not found' });
        
        res.json({ message: 'User deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: 'Server error deleting user' });
    }
};

module.exports = { getUsers, createUser, updateUserRole, updateUser, deleteUser };
