const express = require('express');
const {
  createSchool,
  getSchools,
  getSchoolById,
  updateSchool,
  deleteSchool,
} = require('../controllers/school.controller');

const router = express.Router();

router.post('/', createSchool);
router.get('/', getSchools);
router.get('/:id', getSchoolById);
router.put('/:id', updateSchool);
router.delete('/:id', deleteSchool);

module.exports = router;
