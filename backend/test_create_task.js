async function test() {
    try {
        const response = await fetch('http://localhost:3000/tasks', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title: 'Test Task', description: '' })
        });
        console.log('Status:', response.status);
        const data = await response.json();
        console.log('Body:', JSON.stringify(data));
    } catch (error) {
        console.error('Error:', error);
    }
}
test();
