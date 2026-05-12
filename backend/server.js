const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const employeeRoutes = require('./routes/employees');
const leaveRoutes = require('./routes/leave');
const payrollRoutes = require('./routes/payroll');
const userRoutes = require('./routes/users');
const adminRoutes = require('./routes/admin');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api', authRoutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/leave', leaveRoutes);
app.use('/api/payroll', payrollRoutes);
app.use('/api/payslip', payrollRoutes); // Shared controller for payslip logic
app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/hr', require('./routes/hr'));
app.use('/api/manager', require('./routes/manager'));
app.use('/api/me', require('./routes/me'));

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
