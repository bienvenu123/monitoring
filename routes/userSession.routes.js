const express = require('express');
const {
  createUserSession,
  getUserSessions,
  getUserSessionById,
  updateUserSession,
  deleteUserSession,
} = require('../controllers/userSession.controller');

const router = express.Router();

router.post('/', createUserSession);
router.get('/', getUserSessions);
router.get('/:id', getUserSessionById);
router.put('/:id', updateUserSession);
router.delete('/:id', deleteUserSession);

module.exports = router;
