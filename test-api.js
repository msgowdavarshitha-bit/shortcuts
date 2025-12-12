const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

async function testAPI() {
  try {
    // Test POST request
    const response = await fetch('http://localhost:5000/api/shortcuts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        shortcut: 'Ctrl+C',
        description: 'Copy selected text'
      }),
    });

    console.log('Status:', response.status);
    console.log('Status Text:', response.statusText);
    
    const text = await response.text();
    console.log('Response Text:', text);
    
    try {
      const jsonData = JSON.parse(text);
      console.log('JSON Response:', jsonData);
    } catch (e) {
      console.log('Not JSON response');
    }
  } catch (error) {
    console.error('Error:', error);
  }
}

testAPI();