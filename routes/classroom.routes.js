const express = require('express');
const {
  createClassroom,
  getClassrooms,
  getClassroomById,
  updateClassroom,
  deleteClassroom,
} = require('../controllers/classroom.controller');

const router = express.Router();

router.post('/', createClassroom);
router.get('/', getClassrooms);
router.get('/:id', getClassroomById);
router.put('/:id', updateClassroom);
router.delete('/:id', deleteClassroom);

module.exports = router;
