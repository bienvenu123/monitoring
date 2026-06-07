const EnergyTariff = require('../models/energyTariff.model');

const createEnergyTariff = async (req, res) => {
  try {
    const tariff = await EnergyTariff.create(req.body);
    res.status(201).json({ success: true, data: tariff });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const getEnergyTariffs = async (req, res) => {
  try {
    const filter = {};
    const { school_id, currency, is_active } = req.query;

    if (school_id) filter.school_id = school_id;
    if (currency) filter.currency = currency;
    if (is_active !== undefined) filter.is_active = is_active === 'true';

    const tariffs = await EnergyTariff.find(filter).sort({ valid_from: -1 });
    res.status(200).json({ success: true, data: tariffs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getEnergyTariffById = async (req, res) => {
  try {
    const tariff = await EnergyTariff.findOne({ id: req.params.id });

    if (!tariff) {
      return res.status(404).json({ success: false, message: 'Energy tariff not found' });
    }

    res.status(200).json({ success: true, data: tariff });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateEnergyTariff = async (req, res) => {
  try {
    const tariff = await EnergyTariff.findOneAndUpdate({ id: req.params.id }, req.body, {
      new: true,
      runValidators: true,
    });

    if (!tariff) {
      return res.status(404).json({ success: false, message: 'Energy tariff not found' });
    }

    res.status(200).json({ success: true, data: tariff });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const deleteEnergyTariff = async (req, res) => {
  try {
    const tariff = await EnergyTariff.findOneAndDelete({ id: req.params.id });

    if (!tariff) {
      return res.status(404).json({ success: false, message: 'Energy tariff not found' });
    }

    res.status(200).json({ success: true, message: 'Energy tariff deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createEnergyTariff,
  getEnergyTariffs,
  getEnergyTariffById,
  updateEnergyTariff,
  deleteEnergyTariff,
};
