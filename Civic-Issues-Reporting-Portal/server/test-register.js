const axios = require('axios');

async function testRegistration() {
    try {
        const response = await axios.post('http://localhost:5000/api/auth/register', {
            username: 'testuser999',
            email: 'test999@example.com',
            password: 'test123',
            role: 'user'
        });
        console.log('SUCCESS:', JSON.stringify(response.data, null, 2));
    } catch (error) {
        console.log('ERROR:', error.response?.data || error.message);
    }
}

testRegistration();
