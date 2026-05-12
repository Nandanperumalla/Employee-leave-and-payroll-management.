const mysql = require('mysql2/promise');

// Replace these values with your actual MySQL credentials
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'root12345', // Enter your true password here
    database: 'employee_leave_payroll', // the exact DB name you used inside MySQL
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

module.exports = pool;
