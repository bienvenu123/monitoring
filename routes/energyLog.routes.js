const express = require('express');
const {
  createEnergyLog,
  getEnergyLogs,
  getEnergyLogById,
  updateEnergyLog,
  deleteEnergyLog,
} = require('../controllers/energyLog.controller');

const router = express.Router();

router.post('/', createEnergyLog);
router.get('/', getEnergyLogs);
router.get('/:id', getEnergyLogById);
router.put('/:id', updateEnergyLog);
router.delete('/:id', deleteEnergyLog);

module.exports = router;
