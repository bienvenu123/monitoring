const Classroom = require('../models/classroom.model');

const createClassroom = async (req, res) => {
  try {
    const classroom = await Classroom.create(req.body);
    res.status(201).json({ success: true, data: classroom });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const getClassrooms = async (req, res) => {
  try {
    const filter = req.query.building_id ? { building_id: req.query.building_id } : {};
    const classrooms = await Classroom.find(filter).sort({ created_at: -1 });
    res.status(200).json({ success: true, data: classrooms });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getClassroomById = async (req, res) => {
  try {
    const classroom = await Classroom.findOne({ id: req.params.id });

    if (!classroom) {
      return res.status(404).json({ success: false, message: 'Classroom not found' });
    }

    res.status(200).json({ success: true, data: classroom });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateClassroom = async (req, res) => {
  try {
    const classroom = await Classroom.findOneAndUpdate({ id: req.params.id }, req.body, {
      new: true,
      runValidators: true,
    });

    if (!classroom) {
      return res.status(404).json({ success: false, message: 'Classroom not found' });
    }

    res.status(200).json({ success: true, data: classroom });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const deleteClassroom = async (req, res) => {
  try {
    const classroom = await Classroom.findOneAndDelete({ id: req.params.id });

    if (!classroom) {
      return res.status(404).json({ success: false, message: 'Classroom not found' });
    }

    res.status(200).json({ success: true, message: 'Classroom deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createClassroom,
  getClassrooms,
  getClassroomById,
  updateClassroom,
  deleteClassroom,
};
