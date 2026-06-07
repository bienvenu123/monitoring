const EnergyLog = require('../models/energyLog.model');

const createEnergyLog = async (req, res) => {
  try {
    const log = await EnergyLog.create(req.body);
    res.status(201).json({ success: true, data: log });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const getEnergyLogs = async (req, res) => {
  try {
    const filter = {};
    const { device_id, tariff_id } = req.query;

    if (device_id) filter.device_id = device_id;
    if (tariff_id) filter.tariff_id = tariff_id;

    const logs = await EnergyLog.find(filter).sort({ recorded_at: -1 });
    res.status(200).json({ success: true, data: logs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getEnergyLogById = async (req, res) => {
  try {
    const log = await EnergyLog.findOne({ id: req.params.id });

    if (!log) {
      return res.status(404).json({ success: false, message: 'Energy log not found' });
    }

    res.status(200).json({ success: true, data: log });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateEnergyLog = async (req, res) => {
  try {
    const log = await EnergyLog.findOneAndUpdate({ id: req.params.id }, req.body, {
      new: true,
      runValidators: true,
    });

    if (!log) {
      return res.status(404).json({ success: false, message: 'Energy log not found' });
    }

    res.status(200).json({ success: true, data: log });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const deleteEnergyLog = async (req, res) => {
  try {
    const log = await EnergyLog.findOneAndDelete({ id: req.params.id });

    if (!log) {
      return res.status(404).json({ success: false, message: 'Energy log not found' });
    }

    res.status(200).json({ success: true, message: 'Energy log deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createEnergyLog,
  getEnergyLogs,
  getEnergyLogById,
  updateEnergyLog,
  deleteEnergyLog,
};
