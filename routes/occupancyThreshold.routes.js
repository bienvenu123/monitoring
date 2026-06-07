const express = require('express');
const {
  createOccupancyThreshold,
  getOccupancyThresholds,
  getOccupancyThresholdById,
  updateOccupancyThreshold,
  deleteOccupancyThreshold,
} = require('../controllers/occupancyThreshold.controller');

const router = express.Router();

router.post('/', createOccupancyThreshold);
router.get('/', getOccupancyThresholds);
router.get('/:id', getOccupancyThresholdById);
router.put('/:id', updateOccupancyThreshold);
router.delete('/:id', deleteOccupancyThreshold);

module.exports = router;
