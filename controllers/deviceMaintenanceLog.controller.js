const DeviceMaintenanceLog = require('../models/deviceMaintenanceLog.model');

const createDeviceMaintenanceLog = async (req, res) => {
  try {
    const log = await DeviceMaintenanceLog.create(req.body);
    res.status(201).json({ success: true, data: log });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const getDeviceMaintenanceLogs = async (req, res) => {
  try {
    const filter = {};
    const { device_id, performed_by, maintenance_type } = req.query;

    if (device_id) filter.device_id = device_id;
    if (performed_by) filter.performed_by = performed_by;
    if (maintenance_type) filter.maintenance_type = maintenance_type;

    const logs = await DeviceMaintenanceLog.find(filter).sort({ performed_at: -1 });
    res.status(200).json({ success: true, data: logs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getDeviceMaintenanceLogById = async (req, res) => {
  try {
    const log = await DeviceMaintenanceLog.findOne({ id: req.params.id });

    if (!log) {
      return res.status(404).json({ success: false, message: 'Device maintenance log not found' });
    }

    res.status(200).json({ success: true, data: log });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateDeviceMaintenanceLog = async (req, res) => {
  try {
    const log = await DeviceMaintenanceLog.findOneAndUpdate({ id: req.params.id }, req.body, {
      new: true,
      runValidators: true,
    });

    if (!log) {
      return res.status(404).json({ success: false, message: 'Device maintenance log not found' });
    }

    res.status(200).json({ success: true, data: log });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const deleteDeviceMaintenanceLog = async (req, res) => {
  try {
    const log = await DeviceMaintenanceLog.findOneAndDelete({ id: req.params.id });

    if (!log) {
      return res.status(404).json({ success: false, message: 'Device maintenance log not found' });
    }

    res.status(200).json({ success: true, message: 'Device maintenance log deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createDeviceMaintenanceLog,
  getDeviceMaintenanceLogs,
  getDeviceMaintenanceLogById,
  updateDeviceMaintenanceLog,
  deleteDeviceMaintenanceLog,
};
