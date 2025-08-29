// Simple test without external dependencies
const http = require('http');

function testAPI() {
    const testData = {
        data: ["a", "1", "334", "4", "R", "$"]
    };
    
    const postData = JSON.stringify(testData);
    
    const options = {
        hostname: 'localhost',
        port: 3000,
        path: '/bfhl',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(postData)
        }
    };
    
    const req = http.request(options, (res) => {
        let data = '';
        
        res.on('data', (chunk) => {
            data += chunk;
        });
        
        res.on('end', () => {
            console.log('Response Status:', res.statusCode);
            console.log('Response:', JSON.parse(data));
        });
    });
    
    req.on('error', (error) => {
        console.error('Error:', error);
    });
    
    req.write(postData);
    req.end();
}

// Wait a moment for server to be ready, then test
setTimeout(testAPI, 1000);
