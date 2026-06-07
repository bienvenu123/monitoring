const OccupancyLog = require('../models/occupancyLog.model');

const createOccupancyLog = async (req, res) => {
  try {
    const log = await OccupancyLog.create(req.body);
    res.status(201).json({ success: true, data: log });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const getOccupancyLogs = async (req, res) => {
  try {
    const filter = {};
    const { classroom_id, detection_source } = req.query;

    if (classroom_id) filter.classroom_id = classroom_id;
    if (detection_source) filter.detection_source = detection_source;

    const logs = await OccupancyLog.find(filter).sort({ recorded_at: -1 });
    res.status(200).json({ success: true, data: logs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getOccupancyLogById = async (req, res) => {
  try {
    const log = await OccupancyLog.findOne({ id: req.params.id });

    if (!log) {
      return res.status(404).json({ success: false, message: 'Occupancy log not found' });
    }

    res.status(200).json({ success: true, data: log });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateOccupancyLog = async (req, res) => {
  try {
    const log = await OccupancyLog.findOneAndUpdate({ id: req.params.id }, req.body, {
      new: true,
      runValidators: true,
    });

    if (!log) {
      return res.status(404).json({ success: false, message: 'Occupancy log not found' });
    }

    res.status(200).json({ success: true, data: log });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const deleteOccupancyLog = async (req, res) => {
  try {
    const log = await OccupancyLog.findOneAndDelete({ id: req.params.id });

    if (!log) {
      return res.status(404).json({ success: false, message: 'Occupancy log not found' });
    }

    res.status(200).json({ success: true, message: 'Occupancy log deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createOccupancyLog,
  getOccupancyLogs,
  getOccupancyLogById,
  updateOccupancyLog,
  deleteOccupancyLog,
};
