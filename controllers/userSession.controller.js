const UserSession = require('../models/userSession.model');

const createUserSession = async (req, res) => {
  try {
    const session = await UserSession.create(req.body);
    res.status(201).json({ success: true, data: session });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const getUserSessions = async (req, res) => {
  try {
    const filter = {};
    const { user_id, revoked } = req.query;

    if (user_id) filter.user_id = user_id;
    if (revoked !== undefined) filter.revoked = revoked === 'true';

    const sessions = await UserSession.find(filter).sort({ created_at: -1 });
    res.status(200).json({ success: true, data: sessions });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getUserSessionById = async (req, res) => {
  try {
    const session = await UserSession.findOne({ id: req.params.id });

    if (!session) {
      return res.status(404).json({ success: false, message: 'User session not found' });
    }

    res.status(200).json({ success: true, data: session });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateUserSession = async (req, res) => {
  try {
    const session = await UserSession.findOneAndUpdate({ id: req.params.id }, req.body, {
      new: true,
      runValidators: true,
    });

    if (!session) {
      return res.status(404).json({ success: false, message: 'User session not found' });
    }

    res.status(200).json({ success: true, data: session });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

const deleteUserSession = async (req, res) => {
  try {
    const session = await UserSession.findOneAndDelete({ id: req.params.id });

    if (!session) {
      return res.status(404).json({ success: false, message: 'User session not found' });
    }

    res.status(200).json({ success: true, message: 'User session deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createUserSession,
  getUserSessions,
  getUserSessionById,
  updateUserSession,
  deleteUserSession,
};
