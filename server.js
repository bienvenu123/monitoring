require('dotenv').config();
const dns = require('dns');
const express = require('express');
const mongoose = require('mongoose');

// Windows/local DNS may fail SRV lookups required by mongodb+srv://
dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);

const app = express();

app.use(express.json());

app.get('/health', (req, res) => {
  res.status(200).json({ success: true, message: 'Server is running' });
});

app.use('/api/schools', require('./routes/school.routes'));
app.use('/api/buildings', require('./routes/building.routes'));
app.use('/api/classrooms', require('./routes/classroom.routes'));
app.use('/api/devices', require('./routes/device.routes'));
app.use('/api/device-health-status', require('./routes/deviceHealthStatus.routes'));
app.use('/api/device-maintenance-logs', require('./routes/deviceMaintenanceLog.routes'));
app.use('/api/occupancy-logs', require('./routes/occupancyLog.routes'));
app.use('/api/energy-logs', require('./routes/energyLog.routes'));
app.use('/api/device-control-logs', require('./routes/deviceControlLog.routes'));
app.use('/api/audit-logs', require('./routes/auditLog.routes'));
app.use('/api/occupancy-thresholds', require('./routes/occupancyThreshold.routes'));
app.use('/api/automation-rules', require('./routes/automationRule.routes'));
app.use('/api/energy-tariffs', require('./routes/energyTariff.routes'));
app.use('/api/schedules', require('./routes/schedule.routes'));
app.use('/api/users', require('./routes/user.routes'));
app.use('/api/roles', require('./routes/role.routes'));
app.use('/api/user-sessions', require('./routes/userSession.routes'));
app.use('/api/notifications', require('./routes/notification.routes'));
app.use('/api/alerts', require('./routes/alert.routes'));
app.use('/api/reports', require('./routes/report.routes'));

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

app.use((err, req, res, next) => {
  res.status(500).json({ success: false, message: err.message });
});

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  });
