module.exports = (sequelize, DataTypes) => {
    const Ride = sequelize.define('Ride', {
        rider_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        captain_id: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        pickup_lat: {
            type: DataTypes.DECIMAL(10, 8),
            allowNull: false,
        },
        pickup_lng: {
            type: DataTypes.DECIMAL(11, 8),
            allowNull: false,
        },
        drop_lat: {
            type: DataTypes.DECIMAL(10, 8),
            allowNull: false,
        },
        drop_lng: {
            type: DataTypes.DECIMAL(11, 8),
            allowNull: false,
        },
        pickup_address: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        drop_address: {
            type: DataTypes.TEXT,
            allowNull: true,
        },
        status: {
            type: DataTypes.ENUM('REQUESTED', 'ACCEPTED', 'ARRIVED', 'ON_TRIP', 'COMPLETED', 'CANCELLED'),
            defaultValue: 'REQUESTED',
        },
        fare: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: true,
        },
        surge_multiplier: {
            type: DataTypes.DECIMAL(3, 2),
            defaultValue: 1.0,
        },
        otp: {
            type: DataTypes.STRING(6),
            allowNull: true,
        },
        rating: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
        sos_alert: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
        },
    });

    return Ride;
};
