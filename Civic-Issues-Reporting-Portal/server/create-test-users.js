const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');

async function createTestUser() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        // Create a test user
        const hashedPassword = await bcrypt.hash('password123', 10);
        const testUser = new User({
            username: 'testuser',
            email: 'testuser@example.com',
            password: hashedPassword,
            role: 'user'
        });

        await testUser.save();
        console.log('Test user created successfully!');
        console.log('Username: testuser');
        console.log('Password: password123');

        // Create a test admin
        const adminPassword = await bcrypt.hash('admin123', 10);
        const testAdmin = new User({
            username: 'testadmin',
            email: 'testadmin@example.com',
            password: adminPassword,
            role: 'admin'
        });

        await testAdmin.save();
        console.log('Test admin created successfully!');
        console.log('Username: testadmin');
        console.log('Password: admin123');

        process.exit(0);
    } catch (error) {
        console.error('Error:', error.message);
        process.exit(1);
    }
}

createTestUser();
