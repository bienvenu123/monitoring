const DeviceHealthStatus = require('../models/deviceHealthStatus.model');

const createDeviceHealthStatus = async (req, res) => {
  try {
    const record = await DeviceHealthStatus.create(req.body);
    res.status(201).json({ success: true, data: record });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const getDeviceHealthStatuses = async (req, res) => {
  try {
    const filter = {};
    const { device_id, is_online } = req.query;

    if (device_id) filter.device_id = device_id;
    if (is_online !== undefined) filter.is_online = is_online === 'true';

    const records = await DeviceHealthStatus.find(filter).sort({ recorded_at: -1 });
    res.status(200).json({ success: true, data: records });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getDeviceHealthStatusById = async (req, res) => {
  try {
    const record = await DeviceHealthStatus.findOne({ id: req.params.id });

    if (!record) {
      return res.status(404).json({ success: false, message: 'Device health status not found' });
    }

    res.status(200).json({ success: true, data: record });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateDeviceHealthStatus = async (req, res) => {
  try {
    const record = await DeviceHealthStatus.findOneAndUpdate({ id: req.params.id }, req.body, {
      new: true,
      runValidators: true,
    });

    if (!record) {
      return res.status(404).json({ success: false, message: 'Device health status not found' });
    }

    res.status(200).json({ success: true, data: record });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const deleteDeviceHealthStatus = async (req, res) => {
  try {
    const record = await DeviceHealthStatus.findOneAndDelete({ id: req.params.id });

    if (!record) {
      return res.status(404).json({ success: false, message: 'Device health status not found' });
    }

    res.status(200).json({ success: true, message: 'Device health status deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createDeviceHealthStatus,
  getDeviceHealthStatuses,
  getDeviceHealthStatusById,
  updateDeviceHealthStatus,
  deleteDeviceHealthStatus,
};
