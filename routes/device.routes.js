const express = require('express');
const {
  createDevice,
  getDevices,
  getDeviceById,
  updateDevice,
  deleteDevice,
} = require('../controllers/device.controller');

const router = express.Router();

router.post('/', createDevice);
router.get('/', getDevices);
router.get('/:id', getDeviceById);
router.put('/:id', updateDevice);
router.delete('/:id', deleteDevice);

module.exports = router;
