const jwt = require('jsonwebtoken');

// Change this secret string in production
const JWT_SECRET = 'super_secret_key_123';

const verifyToken = (req, res, next) => {
    const token = req.headers['authorization'];
    
    if (!token) {
        return res.status(403).json({ error: 'A token is required for authentication' });
    }
    
    try {
        // usually format is "Bearer <token>"
        const tokenString = token.startsWith('Bearer ') ? token.slice(7, token.length) : token;
        const decoded = jwt.verify(tokenString, JWT_SECRET);
        req.user = decoded; // Contains id, role, empId
    } catch (err) {
        return res.status(401).json({ error: 'Invalid Token' });
    }
    return next();
};

const checkRole = (roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return res.status(403).json({ error: 'Access denied: Requires permission.' });
        }
        next();
    };
};

module.exports = {
    verifyToken,
    checkRole,
    JWT_SECRET
};
