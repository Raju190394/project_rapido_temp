const bcrypt = require('bcryptjs');
const { sequelize, User } = require('./src/models');

const seedDatabase = async () => {
    try {
        await sequelize.sync({ force: false }); // Don't drop existing tables

        const hashedPassword = await bcrypt.hash('password123', 10);

        const users = [
            {
                name: 'Test Rider',
                phone: '9999999999',
                email: 'rider@test.com',
                password: hashedPassword,
                role: 'RIDER',
            },
            {
                name: 'Test Captain',
                phone: '8888888888',
                email: 'captain@test.com',
                password: hashedPassword,
                role: 'CAPTAIN',
                status: 'ONLINE',
                current_lat: 12.9716,
                current_lng: 77.5946
            }
        ];

        for (const user of users) {
            const exists = await User.findOne({ where: { email: user.email } });
            if (!exists) {
                await User.create(user);
                console.log(`Created user: ${user.name} (${user.role})`);
            } else {
                console.log(`User already exists: ${user.name}`);
            }
        }

        console.log('Seeding completed successfully!');
        process.exit();
    } catch (error) {
        console.error('Error during seeding:', error);
        process.exit(1);
    }
};

seedDatabase();
