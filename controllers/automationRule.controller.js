const AutomationRule = require('../models/automationRule.model');

const createAutomationRule = async (req, res) => {
  try {
    const rule = await AutomationRule.create(req.body);
    res.status(201).json({ success: true, data: rule });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const getAutomationRules = async (req, res) => {
  try {
    const filter = {};
    const { classroom_id, threshold_id, device_type, action, is_active } = req.query;

    if (classroom_id) filter.classroom_id = classroom_id;
    if (threshold_id) filter.threshold_id = threshold_id;
    if (device_type) filter.device_type = device_type;
    if (action) filter.action = action;
    if (is_active !== undefined) filter.is_active = is_active === 'true';

    const rules = await AutomationRule.find(filter).sort({ created_at: -1 });
    res.status(200).json({ success: true, data: rules });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getAutomationRuleById = async (req, res) => {
  try {
    const rule = await AutomationRule.findOne({ id: req.params.id });

    if (!rule) {
      return res.status(404).json({ success: false, message: 'Automation rule not found' });
    }

    res.status(200).json({ success: true, data: rule });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateAutomationRule = async (req, res) => {
  try {
    const rule = await AutomationRule.findOneAndUpdate({ id: req.params.id }, req.body, {
      new: true,
      runValidators: true,
    });

    if (!rule) {
      return res.status(404).json({ success: false, message: 'Automation rule not found' });
    }

    res.status(200).json({ success: true, data: rule });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const deleteAutomationRule = async (req, res) => {
  try {
    const rule = await AutomationRule.findOneAndDelete({ id: req.params.id });

    if (!rule) {
      return res.status(404).json({ success: false, message: 'Automation rule not found' });
    }

    res.status(200).json({ success: true, message: 'Automation rule deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createAutomationRule,
  getAutomationRules,
  getAutomationRuleById,
  updateAutomationRule,
  deleteAutomationRule,
};
