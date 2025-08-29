// Quick validation test for the BFHL API
const testCases = [
    {
        name: "Example A",
        input: ["a", "1", "334", "4", "R", "$"],
        expected: {
            odd_numbers: ["1"],
            even_numbers: ["334", "4"],
            alphabets: ["A", "R"],
            special_characters: ["$"],
            sum: "339"
        }
    },
    {
        name: "Example B",
        input: ["2", "a", "y", "4", "&", "-", "*", "5", "92", "b"],
        expected: {
            odd_numbers: ["5"],
            even_numbers: ["2", "4", "92"],
            alphabets: ["A", "Y", "B"],
            special_characters: ["&", "-", "*"],
            sum: "103"
        }
    },
    {
        name: "Example C",
        input: ["A", "ABcD", "DOE"],
        expected: {
            odd_numbers: [],
            even_numbers: [],
            alphabets: ["A", "ABCD", "DOE"],
            special_characters: [],
            sum: "0"
        }
    }
];

async function validateLogic() {
    console.log("=".repeat(50));
    console.log("BFHL API Logic Validation");
    console.log("=".repeat(50));
    
    for (let testCase of testCases) {
        console.log(`\nTesting ${testCase.name}:`);
        console.log(`Input: ${JSON.stringify(testCase.input)}`);
        
        try {
            const response = await fetch('http://localhost:3000/bfhl', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ data: testCase.input })
            });
            
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            
            const result = await response.json();
            
            console.log("\nActual Response:");
            console.log(`- is_success: ${result.is_success}`);
            console.log(`- user_id: ${result.user_id}`);
            console.log(`- email: ${result.email}`);
            console.log(`- roll_number: ${result.roll_number}`);
            console.log(`- odd_numbers: ${JSON.stringify(result.odd_numbers)}`);
            console.log(`- even_numbers: ${JSON.stringify(result.even_numbers)}`);
            console.log(`- alphabets: ${JSON.stringify(result.alphabets)}`);
            console.log(`- special_characters: ${JSON.stringify(result.special_characters)}`);
            console.log(`- sum: ${result.sum}`);
            console.log(`- concat_string: ${result.concat_string}`);
            
            // Validate key fields
            console.log("\nValidation:");
            const validations = [
                { field: "is_success", pass: result.is_success === true },
                { field: "odd_numbers", pass: JSON.stringify(result.odd_numbers) === JSON.stringify(testCase.expected.odd_numbers) },
                { field: "even_numbers", pass: JSON.stringify(result.even_numbers) === JSON.stringify(testCase.expected.even_numbers) },
                { field: "alphabets", pass: JSON.stringify(result.alphabets) === JSON.stringify(testCase.expected.alphabets) },
                { field: "special_characters", pass: JSON.stringify(result.special_characters) === JSON.stringify(testCase.expected.special_characters) },
                { field: "sum", pass: result.sum === testCase.expected.sum }
            ];
            
            validations.forEach(v => {
                console.log(`- ${v.field}: ${v.pass ? '✅ PASS' : '❌ FAIL'}`);
            });
            
        } catch (error) {
            console.log(`❌ Error: ${error.message}`);
        }
        
        console.log("-".repeat(40));
    }
    
    // Test GET endpoint
    try {
        console.log("\nTesting GET /bfhl:");
        const getResponse = await fetch('http://localhost:3000/bfhl');
        const getResult = await getResponse.json();
        console.log(`Response: ${JSON.stringify(getResult)}`);
        console.log(`✅ GET endpoint working`);
    } catch (error) {
        console.log(`❌ GET endpoint error: ${error.message}`);
    }
    
    console.log("\n" + "=".repeat(50));
    console.log("Validation Complete!");
    console.log("=".repeat(50));
}

// Note: This requires Node.js 18+ for fetch API
if (typeof fetch === 'undefined') {
    console.log("⚠️  This test requires Node.js 18+ or you can install node-fetch");
    console.log("Run: npm install node-fetch@2");
    console.log("Then uncomment the line below:");
    // const fetch = require('node-fetch');
} else {
    validateLogic();
}
