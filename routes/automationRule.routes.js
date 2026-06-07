const express = require('express');
const {
  createAutomationRule,
  getAutomationRules,
  getAutomationRuleById,
  updateAutomationRule,
  deleteAutomationRule,
} = require('../controllers/automationRule.controller');

const router = express.Router();

router.post('/', createAutomationRule);
router.get('/', getAutomationRules);
router.get('/:id', getAutomationRuleById);
router.put('/:id', updateAutomationRule);
router.delete('/:id', deleteAutomationRule);

module.exports = router;
