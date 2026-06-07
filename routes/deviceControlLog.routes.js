const express = require('express');
const {
  createDeviceControlLog,
  getDeviceControlLogs,
  getDeviceControlLogById,
  updateDeviceControlLog,
  deleteDeviceControlLog,
} = require('../controllers/deviceControlLog.controller');

const router = express.Router();

router.post('/', createDeviceControlLog);
router.get('/', getDeviceControlLogs);
router.get('/:id', getDeviceControlLogById);
router.put('/:id', updateDeviceControlLog);
router.delete('/:id', deleteDeviceControlLog);

module.exports = router;
