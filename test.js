const fetch = require('node-fetch');

// Test data from the examples
const testCases = [
    {
        name: "Example A",
        data: ["a", "1", "334", "4", "R", "$"],
        expected: {
            odd_numbers: ["1"],
            even_numbers: ["334", "4"],
            alphabets: ["A", "R"],
            special_characters: ["$"],
            sum: "339",
            concat_string: "Ra"
        }
    },
    {
        name: "Example B", 
        data: ["2", "a", "y", "4", "&", "-", "*", "5", "92", "b"],
        expected: {
            odd_numbers: ["5"],
            even_numbers: ["2", "4", "92"],
            alphabets: ["A", "Y", "B"],
            special_characters: ["&", "-", "*"],
            sum: "103",
            concat_string: "ByA"
        }
    },
    {
        name: "Example C",
        data: ["A", "ABcD", "DOE"],
        expected: {
            odd_numbers: [],
            even_numbers: [],
            alphabets: ["A", "ABCD", "DOE"],
            special_characters: [],
            sum: "0",
            concat_string: "EoDdCbAa"
        }
    }
];

async function testAPI() {
    const baseURL = 'http://localhost:3000';
    
    console.log('Testing BFHL API...\n');
    
    for (const testCase of testCases) {
        console.log(`Testing ${testCase.name}:`);
        console.log('Input:', JSON.stringify(testCase.data));
        
        try {
            const response = await fetch(`${baseURL}/bfhl`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ data: testCase.data })
            });
            
            const result = await response.json();
            
            console.log('Response:', JSON.stringify(result, null, 2));
            
            // Verify key fields
            console.log('Verification:');
            console.log(`- Status: ${result.is_success ? 'PASS' : 'FAIL'}`);
            console.log(`- Odd numbers: ${JSON.stringify(result.odd_numbers) === JSON.stringify(testCase.expected.odd_numbers) ? 'PASS' : 'FAIL'}`);
            console.log(`- Even numbers: ${JSON.stringify(result.even_numbers) === JSON.stringify(testCase.expected.even_numbers) ? 'PASS' : 'FAIL'}`);
            console.log(`- Alphabets: ${JSON.stringify(result.alphabets) === JSON.stringify(testCase.expected.alphabets) ? 'PASS' : 'FAIL'}`);
            console.log(`- Special chars: ${JSON.stringify(result.special_characters) === JSON.stringify(testCase.expected.special_characters) ? 'PASS' : 'FAIL'}`);
            console.log(`- Sum: ${result.sum === testCase.expected.sum ? 'PASS' : 'FAIL'}`);
            console.log(`- Concat string: ${result.concat_string === testCase.expected.concat_string ? 'PASS' : 'FAIL'}`);
            
        } catch (error) {
            console.error('Error:', error.message);
        }
        
        console.log('\n' + '='.repeat(50) + '\n');
    }
    
    // Test GET endpoint
    try {
        const getResponse = await fetch(`${baseURL}/bfhl`);
        const getResult = await getResponse.json();
        console.log('GET /bfhl test:');
        console.log(JSON.stringify(getResult, null, 2));
    } catch (error) {
        console.error('GET test error:', error.message);
    }
}

// Note: This test requires node-fetch. Install with: npm install node-fetch@2
testAPI();
