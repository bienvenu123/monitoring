const School = require('../models/school.model');

const createSchool = async (req, res) => {
  try {
    const school = await School.create(req.body);
    res.status(201).json({ success: true, data: school });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const getSchools = async (req, res) => {
  try {
    const schools = await School.find().sort({ created_at: -1 });
    res.status(200).json({ success: true, data: schools });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getSchoolById = async (req, res) => {
  try {
    const school = await School.findOne({ id: req.params.id });

    if (!school) {
      return res.status(404).json({ success: false, message: 'School not found' });
    }

    res.status(200).json({ success: true, data: school });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateSchool = async (req, res) => {
  try {
    const school = await School.findOneAndUpdate({ id: req.params.id }, req.body, {
      new: true,
      runValidators: true,
    });

    if (!school) {
      return res.status(404).json({ success: false, message: 'School not found' });
    }

    res.status(200).json({ success: true, data: school });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const deleteSchool = async (req, res) => {
  try {
    const school = await School.findOneAndDelete({ id: req.params.id });

    if (!school) {
      return res.status(404).json({ success: false, message: 'School not found' });
    }

    res.status(200).json({ success: true, message: 'School deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createSchool,
  getSchools,
  getSchoolById,
  updateSchool,
  deleteSchool,
};
