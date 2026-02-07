const express = require('express');
const router = express.Router();
const { User, Ride } = require('../models');
const authMiddleware = require('../middlewares/authMiddleware');

// For simplicity in this demo, we'll just check if the user exists. 
// In a real app, you'd check for a role === 'ADMIN'
router.get('/stats', authMiddleware, async (req, res) => {
    try {
        const totalRiders = await User.count({ where: { role: 'RIDER' } });
        const totalCaptains = await User.count({ where: { role: 'CAPTAIN' } });
        const activeRides = await Ride.count({ where: { status: ['REQUESTED', 'ACCEPTED', 'ARRIVED', 'ON_TRIP'] } });
        const completedRides = await Ride.count({ where: { status: 'COMPLETED' } });

        res.json({ totalRiders, totalCaptains, activeRides, completedRides });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.get('/users', authMiddleware, async (req, res) => {
    try {
        const users = await User.findAll({ attributes: { exclude: ['password'] } });
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.get('/rides', authMiddleware, async (req, res) => {
    try {
        const rides = await Ride.findAll({
            include: [
                { model: User, as: 'Rider', attributes: ['name', 'phone'] },
                { model: User, as: 'Captain', attributes: ['name', 'phone'] }
            ],
            order: [['createdAt', 'DESC']]
        });
        res.json(rides);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
