module.exports = (sequelize, DataTypes) => {
    const User = sequelize.define('User', {
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        phone: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true,
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        role: {
            type: DataTypes.ENUM('RIDER', 'CAPTAIN'),
            allowNull: false,
        },
        status: {
            type: DataTypes.ENUM('ONLINE', 'OFFLINE'),
            defaultValue: 'OFFLINE',
        },
        current_lat: {
            type: DataTypes.DECIMAL(10, 8),
            allowNull: true,
        },
        current_lng: {
            type: DataTypes.DECIMAL(11, 8),
            allowNull: true,
        },
        rating: {
            type: DataTypes.DECIMAL(3, 2),
            defaultValue: 5.0,
        },
    });

    return User;
};
