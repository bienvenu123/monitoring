const OccupancyThreshold = require('../models/occupancyThreshold.model');

const createOccupancyThreshold = async (req, res) => {
  try {
    const threshold = await OccupancyThreshold.create(req.body);
    res.status(201).json({ success: true, data: threshold });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const getOccupancyThresholds = async (req, res) => {
  try {
    const filter = {};
    const { classroom_id, is_active } = req.query;

    if (classroom_id) filter.classroom_id = classroom_id;
    if (is_active !== undefined) filter.is_active = is_active === 'true';

    const thresholds = await OccupancyThreshold.find(filter).sort({ priority: 1, created_at: -1 });
    res.status(200).json({ success: true, data: thresholds });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getOccupancyThresholdById = async (req, res) => {
  try {
    const threshold = await OccupancyThreshold.findOne({ id: req.params.id });

    if (!threshold) {
      return res.status(404).json({ success: false, message: 'Occupancy threshold not found' });
    }

    res.status(200).json({ success: true, data: threshold });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateOccupancyThreshold = async (req, res) => {
  try {
    const threshold = await OccupancyThreshold.findOneAndUpdate({ id: req.params.id }, req.body, {
      new: true,
      runValidators: true,
    });

    if (!threshold) {
      return res.status(404).json({ success: false, message: 'Occupancy threshold not found' });
    }

    res.status(200).json({ success: true, data: threshold });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const deleteOccupancyThreshold = async (req, res) => {
  try {
    const threshold = await OccupancyThreshold.findOneAndDelete({ id: req.params.id });

    if (!threshold) {
      return res.status(404).json({ success: false, message: 'Occupancy threshold not found' });
    }

    res.status(200).json({ success: true, message: 'Occupancy threshold deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createOccupancyThreshold,
  getOccupancyThresholds,
  getOccupancyThresholdById,
  updateOccupancyThreshold,
  deleteOccupancyThreshold,
};
