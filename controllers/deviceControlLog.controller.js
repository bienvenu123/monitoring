const DeviceControlLog = require('../models/deviceControlLog.model');

const createDeviceControlLog = async (req, res) => {
  try {
    const log = await DeviceControlLog.create(req.body);
    res.status(201).json({ success: true, data: log });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const getDeviceControlLogs = async (req, res) => {
  try {
    const filter = {};
    const { device_id, rule_id, action, triggered_by, triggered_by_user } = req.query;

    if (device_id) filter.device_id = device_id;
    if (rule_id) filter.rule_id = rule_id;
    if (action) filter.action = action;
    if (triggered_by) filter.triggered_by = triggered_by;
    if (triggered_by_user) filter.triggered_by_user = triggered_by_user;

    const logs = await DeviceControlLog.find(filter).sort({ executed_at: -1 });
    res.status(200).json({ success: true, data: logs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getDeviceControlLogById = async (req, res) => {
  try {
    const log = await DeviceControlLog.findOne({ id: req.params.id });

    if (!log) {
      return res.status(404).json({ success: false, message: 'Device control log not found' });
    }

    res.status(200).json({ success: true, data: log });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateDeviceControlLog = async (req, res) => {
  try {
    const log = await DeviceControlLog.findOneAndUpdate({ id: req.params.id }, req.body, {
      new: true,
      runValidators: true,
    });

    if (!log) {
      return res.status(404).json({ success: false, message: 'Device control log not found' });
    }

    res.status(200).json({ success: true, data: log });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const deleteDeviceControlLog = async (req, res) => {
  try {
    const log = await DeviceControlLog.findOneAndDelete({ id: req.params.id });

    if (!log) {
      return res.status(404).json({ success: false, message: 'Device control log not found' });
    }

    res.status(200).json({ success: true, message: 'Device control log deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createDeviceControlLog,
  getDeviceControlLogs,
  getDeviceControlLogById,
  updateDeviceControlLog,
  deleteDeviceControlLog,
};
