const db = require('../config/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../middleware/auth');

const login = async (req, res) => {
    try {
        const { username, password } = req.body;
        
        const [rows] = await db.query('SELECT * FROM User_Account WHERE Username = ?', [username]);
        if (rows.length === 0) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        
        const user = rows[0];
        // If password are not hashed in their manual DB, we mock the match to username==password or similar
        // Ideally we use bcrypt: const isMatch = await bcrypt.compare(password, user.password);
        // Assuming plain text for "already created database" without hashed passwords, or fallback to hash comparison
        const isMatch = password === user.Password || await bcrypt.compare(password, user.Password).catch(()=>false);
        
        if (!isMatch) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }
        
        const token = jwt.sign({ id: user.User_ID, role: user.Role, employeeId: user.Emp_ID }, JWT_SECRET, { expiresIn: '8h' });
        
        res.json({
            message: 'Login successful',
            token,
            user: { id: user.User_ID, username: user.Username, role: user.Role, employeeId: user.Emp_ID }
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error during login' });
    }
};

const register = async (req, res) => {
    try {
        const { username, password, role, employee_id } = req.body;
        
        // Ensure user doesn't already exist
        const [existing] = await db.query('SELECT User_ID FROM User_Account WHERE Username = ?', [username]);
        if (existing.length > 0) {
            return res.status(400).json({ error: 'Username already exists' });
        }
        
        const [result] = await db.query(
            'INSERT INTO User_Account (User_ID, Username, Password, Role, Emp_ID) VALUES (UUID(), ?, ?, ?, ?)',
            [username, password, role, employee_id || null]
        );
        
        res.status(201).json({ message: 'User registered successfully', userId: result.insertId });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error during registration' });
    }
};

module.exports = { login, register };
