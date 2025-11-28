const axios = require('axios');

async function testRegistration() {
    try {
        const response = await axios.post('http://localhost:5000/api/auth/register', {
            username: 'testuser999',
            email: 'testuser999@example.com',
            password: 'password123',
            role: 'user'
        });
        console.log('✅ Registration successful!');
        console.log('Response:', response.data);
    } catch (error) {
        console.log('❌ Registration failed!');
        console.log('Error:', error.response?.data || error.message);
    }
}

testRegistration();
