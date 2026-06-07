const Building = require('../models/building.model');

const createBuilding = async (req, res) => {
  try {
    const building = await Building.create(req.body);
    res.status(201).json({ success: true, data: building });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const getBuildings = async (req, res) => {
  try {
    const filter = req.query.school_id ? { school_id: req.query.school_id } : {};
    const buildings = await Building.find(filter).sort({ created_at: -1 });
    res.status(200).json({ success: true, data: buildings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getBuildingById = async (req, res) => {
  try {
    const building = await Building.findOne({ id: req.params.id });

    if (!building) {
      return res.status(404).json({ success: false, message: 'Building not found' });
    }

    res.status(200).json({ success: true, data: building });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateBuilding = async (req, res) => {
  try {
    const building = await Building.findOneAndUpdate({ id: req.params.id }, req.body, {
      new: true,
      runValidators: true,
    });

    if (!building) {
      return res.status(404).json({ success: false, message: 'Building not found' });
    }

    res.status(200).json({ success: true, data: building });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const deleteBuilding = async (req, res) => {
  try {
    const building = await Building.findOneAndDelete({ id: req.params.id });

    if (!building) {
      return res.status(404).json({ success: false, message: 'Building not found' });
    }

    res.status(200).json({ success: true, message: 'Building deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createBuilding,
  getBuildings,
  getBuildingById,
  updateBuilding,
  deleteBuilding,
};
