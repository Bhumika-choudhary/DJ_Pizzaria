// Simple test using built-in fetch (Node 18+)
const testRegistration = async () => {
  try {
    const response = await fetch('https://dj-pizzaria.onrender.com/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: 'Test User',
        email: 'testuser@example.com',
        phone: '9876543210',
        password: 'password123',
        confirmPassword: 'password123'
      })
    });

    const data = await response.json();
    console.log('Response status:', response.status);
    console.log('Response data:', data);

    if (data.success) {
      console.log('✅ Registration successful! User data should now be in Atlas.');
    } else {
      console.log('❌ Registration failed:', data.message);
    }
  } catch (error) {
    console.error('Error:', error.message);
  }
};

testRegistration();
