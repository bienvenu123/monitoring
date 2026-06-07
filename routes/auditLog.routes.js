const express = require('express');
const {
  createAuditLog,
  getAuditLogs,
  getAuditLogById,
  updateAuditLog,
  deleteAuditLog,
} = require('../controllers/auditLog.controller');

const router = express.Router();

router.post('/', createAuditLog);
router.get('/', getAuditLogs);
router.get('/:id', getAuditLogById);
router.put('/:id', updateAuditLog);
router.delete('/:id', deleteAuditLog);

module.exports = router;
