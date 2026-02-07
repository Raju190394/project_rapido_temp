const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/authMiddleware');
const { User } = require('../models');

router.patch('/toggle-status', authMiddleware, async (req, res) => {
    try {
        const { status } = req.body; // ONLINE or OFFLINE
        await User.update({ status }, { where: { id: req.user.id } });
        res.json({ message: `Captain is now ${status}` });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
