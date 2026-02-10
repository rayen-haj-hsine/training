async function testConnection() {
    const API_URL = 'http://192.168.1.158:3000';

    console.log('Testing GET /tasks...');
    try {
        const getResponse = await fetch(`${API_URL}/tasks`);
        console.log('GET Status:', getResponse.status);
        const tasks = await getResponse.json();
        console.log('GET Body:', tasks);
    } catch (error) {
        console.error('GET Error:', error);
    }

    console.log('\nTesting POST /tasks...');
    try {
        const postResponse = await fetch(`${API_URL}/tasks`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title: 'Frontend Test', description: 'Test from frontend' })
        });
        console.log('POST Status:', postResponse.status);
        const result = await postResponse.json();
        console.log('POST Body:', result);
    } catch (error) {
        console.error('POST Error:', error);
    }
}

testConnection();
