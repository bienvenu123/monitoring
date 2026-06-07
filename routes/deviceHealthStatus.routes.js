const express = require('express');
const {
  createDeviceHealthStatus,
  getDeviceHealthStatuses,
  getDeviceHealthStatusById,
  updateDeviceHealthStatus,
  deleteDeviceHealthStatus,
} = require('../controllers/deviceHealthStatus.controller');

const router = express.Router();

router.post('/', createDeviceHealthStatus);
router.get('/', getDeviceHealthStatuses);
router.get('/:id', getDeviceHealthStatusById);
router.put('/:id', updateDeviceHealthStatus);
router.delete('/:id', deleteDeviceHealthStatus);

module.exports = router;
