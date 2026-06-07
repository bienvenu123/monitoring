const express = require('express');
const {
  createEnergyTariff,
  getEnergyTariffs,
  getEnergyTariffById,
  updateEnergyTariff,
  deleteEnergyTariff,
} = require('../controllers/energyTariff.controller');

const router = express.Router();

router.post('/', createEnergyTariff);
router.get('/', getEnergyTariffs);
router.get('/:id', getEnergyTariffById);
router.put('/:id', updateEnergyTariff);
router.delete('/:id', deleteEnergyTariff);

module.exports = router;
