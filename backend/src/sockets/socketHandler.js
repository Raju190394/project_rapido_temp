const jwt = require('jsonwebtoken');
const { User, Ride } = require('../models');

module.exports = (io) => {
    io.use(async (socket, next) => {
        try {
            const token = socket.handshake.auth.token;
            if (!token) return next(new Error("Authentication error"));

            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            const user = await User.findByPk(decoded.userId);
            if (!user) return next(new Error("User not found"));

            socket.user = user;
            next();
        } catch (err) {
            next(new Error("Authentication error"));
        }
    });

    io.on('connection', (socket) => {
        console.log(`User connected: ${socket.user.id} (${socket.user.role})`);

        // Join a room based on user ID for personal notifications
        socket.join(`user_${socket.user.id}`);

        if (socket.user.role === 'CAPTAIN') {
            socket.join('all_captains');
            // Update captain status to online when connected if needed
        }

        // Live location update from captain
        socket.on('update_location', async (data) => {
            if (socket.user.role !== 'CAPTAIN') return;

            const { lat, lng } = data;
            await User.update({ current_lat: lat, current_lng: lng }, { where: { id: socket.user.id } });

            // If captain is on a ride, notify the rider
            const activeRide = await Ride.findOne({
                where: { captain_id: socket.user.id, status: ['ACCEPTED', 'ARRIVED', 'ON_TRIP'] }
            });

            if (activeRide) {
                io.to(`ride_${activeRide.id}`).emit('captain_location_update', { lat, lng });
            }
        });

        // Join ride room
        socket.on('join_ride', (rideId) => {
            socket.join(`ride_${rideId}`);
            console.log(`User ${socket.user.id} joined ride room: ${rideId}`);
        });

        socket.on('disconnect', () => {
            console.log(`User disconnected: ${socket.user.id}`);
        });
    });
};
