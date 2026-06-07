const express = require('express');
const {
  createDeviceMaintenanceLog,
  getDeviceMaintenanceLogs,
  getDeviceMaintenanceLogById,
  updateDeviceMaintenanceLog,
  deleteDeviceMaintenanceLog,
} = require('../controllers/deviceMaintenanceLog.controller');

const router = express.Router();

router.post('/', createDeviceMaintenanceLog);
router.get('/', getDeviceMaintenanceLogs);
router.get('/:id', getDeviceMaintenanceLogById);
router.put('/:id', updateDeviceMaintenanceLog);
router.delete('/:id', deleteDeviceMaintenanceLog);

module.exports = router;
