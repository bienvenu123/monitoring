const Device = require('../models/device.model');

const createDevice = async (req, res) => {
  try {
    const device = await Device.create(req.body);
    res.status(201).json({ success: true, data: device });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const getDevices = async (req, res) => {
  try {
    const filter = {};
    const { classroom_id, type, status } = req.query;

    if (classroom_id) filter.classroom_id = classroom_id;
    if (type) filter.type = type;
    if (status) filter.status = status;

    const devices = await Device.find(filter).sort({ created_at: -1 });
    res.status(200).json({ success: true, data: devices });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getDeviceById = async (req, res) => {
  try {
    const device = await Device.findOne({ id: req.params.id });

    if (!device) {
      return res.status(404).json({ success: false, message: 'Device not found' });
    }

    res.status(200).json({ success: true, data: device });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateDevice = async (req, res) => {
  try {
    const device = await Device.findOneAndUpdate({ id: req.params.id }, req.body, {
      new: true,
      runValidators: true,
    });

    if (!device) {
      return res.status(404).json({ success: false, message: 'Device not found' });
    }

    res.status(200).json({ success: true, data: device });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const deleteDevice = async (req, res) => {
  try {
    const device = await Device.findOneAndDelete({ id: req.params.id });

    if (!device) {
      return res.status(404).json({ success: false, message: 'Device not found' });
    }

    res.status(200).json({ success: true, message: 'Device deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createDevice,
  getDevices,
  getDeviceById,
  updateDevice,
  deleteDevice,
};
