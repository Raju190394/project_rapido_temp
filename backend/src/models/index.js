const { Sequelize, DataTypes } = require('sequelize');
const dotenv = require('dotenv');

dotenv.config();

const sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: 'mysql',
    logging: false,
});

const User = require('./user')(sequelize, DataTypes);
const Ride = require('./ride')(sequelize, DataTypes);

// Associations
User.hasMany(Ride, { as: 'RidesAsRider', foreignKey: 'rider_id' });
User.hasMany(Ride, { as: 'RidesAsCaptain', foreignKey: 'captain_id' });
Ride.belongsTo(User, { as: 'Rider', foreignKey: 'rider_id' });
Ride.belongsTo(User, { as: 'Captain', foreignKey: 'captain_id' });

module.exports = { sequelize, User, Ride };
