const express = require('express');
const router = express.Router();
const rideController = require('../controllers/rideController');
const authMiddleware = require('../middlewares/authMiddleware');

router.post('/request', authMiddleware, rideController.createRide);
router.post('/accept/:rideId', authMiddleware, rideController.acceptRide);
router.post('/start/:rideId', authMiddleware, rideController.startTrip);
router.patch('/status/:rideId', authMiddleware, rideController.updateRideStatus);

module.exports = router;
