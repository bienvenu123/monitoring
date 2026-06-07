const express = require('express');
const {
  createOccupancyLog,
  getOccupancyLogs,
  getOccupancyLogById,
  updateOccupancyLog,
  deleteOccupancyLog,
} = require('../controllers/occupancyLog.controller');

const router = express.Router();

router.post('/', createOccupancyLog);
router.get('/', getOccupancyLogs);
router.get('/:id', getOccupancyLogById);
router.put('/:id', updateOccupancyLog);
router.delete('/:id', deleteOccupancyLog);

module.exports = router;
