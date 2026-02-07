const { Ride, User } = require('../models');

exports.createRide = async (req, res) => {
    try {
        const { pickup_lat, pickup_lng, drop_lat, drop_lng, pickup_address, drop_address } = req.body;
        const rider_id = req.user.id;

        // Dummy Surge Calculation (Random for Demo)
        const hour = new Date().getHours();
        const isSurgeTime = hour >= 18 && hour <= 21; // Peak hours
        const surge_multiplier = isSurgeTime ? (1.5 + Math.random()).toFixed(2) : 1.0;

        // Dummy fare calculation
        const distance = Math.sqrt(Math.pow(drop_lat - pickup_lat, 2) + Math.pow(drop_lng - pickup_lng, 2)) * 100;
        const fare = (Math.max(20, distance) * surge_multiplier).toFixed(2);

        // Generate 4-digit OTP
        const otp = Math.floor(1000 + Math.random() * 9000).toString();

        const ride = await Ride.create({
            rider_id,
            pickup_lat, pickup_lng, drop_lat, drop_lng,
            pickup_address, drop_address,
            fare, surge_multiplier,
            otp,
            status: 'REQUESTED'
        });

        const io = req.app.get('io');
        io.to('all_captains').emit('new_ride_request', ride);

        res.status(201).json(ride);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.acceptRide = async (req, res) => {
    try {
        const { rideId } = req.params;
        const captain_id = req.user.id;

        const ride = await Ride.findByPk(rideId);
        if (!ride || ride.status !== 'REQUESTED') {
            return res.status(400).json({ message: 'Ride not available' });
        }

        await ride.update({ captain_id, status: 'ACCEPTED' });

        const io = req.app.get('io');
        io.to(`user_${ride.rider_id}`).emit('ride_accepted', ride);

        res.json(ride);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.startTrip = async (req, res) => {
    try {
        const { rideId } = req.params;
        const { otp } = req.body;

        const ride = await Ride.findByPk(rideId);
        if (!ride) return res.status(404).json({ message: 'Ride not found' });

        if (ride.otp !== otp) {
            return res.status(400).json({ message: 'Invalid OTP' });
        }

        await ride.update({ status: 'ON_TRIP' });

        const io = req.app.get('io');
        io.to(`user_${ride.rider_id}`).emit('ride_status_update', { rideId, status: 'ON_TRIP' });

        res.json(ride);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.updateRideStatus = async (req, res) => {
    try {
        const { rideId } = req.params;
        const { status, rating, sos } = req.body;

        const ride = await Ride.findByPk(rideId);
        if (!ride) return res.status(404).json({ message: 'Ride not found' });

        const updateData = { status };
        if (rating) updateData.rating = rating;
        if (sos) updateData.sos_alert = true;

        await ride.update(updateData);

        const io = req.app.get('io');
        io.to(`user_${ride.rider_id}`).emit('ride_status_update', { rideId, status, sos: updateData.sos_alert });

        res.json(ride);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
