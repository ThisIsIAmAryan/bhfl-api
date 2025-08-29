const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// User details - Replace with your actual details
const USER_DATA = {
    user_id: "aryan_sharma_17032004", // Replace with your full_name_ddmmyyyy
    email: "aryanshar17@gmail.com",        // Replace with your email
    roll_number: "22BCT0214"        // Replace with your roll number
};

// Helper function to check if a character is alphabetic
function isAlpha(char) {
    return /^[a-zA-Z]$/.test(char);
}

// Helper function to check if a character is numeric
function isNumeric(char) {
    return /^[0-9]$/.test(char);
}

// Helper function to check if a character is special
function isSpecialChar(char) {
    return !isAlpha(char) && !isNumeric(char);
}

// Helper function to process concatenation string
function createConcatString(alphabets) {
    // Extract all alphabetical characters from the alphabets array
    let allChars = '';
    
    for (let item of alphabets) {
        for (let char of item) {
            if (isAlpha(char)) {
                allChars += char.toLowerCase();
            }
        }
    }
    
    // Reverse the string
    let reversed = allChars.split('').reverse().join('');
    
    // Apply alternating caps
    let result = '';
    for (let i = 0; i < reversed.length; i++) {
        if (i % 2 === 0) {
            result += reversed[i].toLowerCase();
        } else {
            result += reversed[i].toUpperCase();
        }
    }
    
    return result;
}

// Main POST route
app.post('/bfhl', (req, res) => {
    try {
        const { data } = req.body;
        
        // Validate input
        if (!data || !Array.isArray(data)) {
            return res.status(400).json({
                is_success: false,
                error: "Invalid input: 'data' should be an array"
            });
        }
        
        // Initialize arrays and variables
        const oddNumbers = [];
        const evenNumbers = [];
        const alphabets = [];
        const specialCharacters = [];
        let sum = 0;
        
        // Process each item in the data array
        for (let item of data) {
            const itemStr = String(item);
            
            // Check if the entire item is a number
            if (!isNaN(itemStr) && itemStr.trim() !== '') {
                const num = parseInt(itemStr);
                sum += num;
                
                if (num % 2 === 0) {
                    evenNumbers.push(itemStr);
                } else {
                    oddNumbers.push(itemStr);
                }
            }
            // Check if the item contains only alphabetic characters
            else if (itemStr.split('').every(char => isAlpha(char))) {
                alphabets.push(itemStr.toUpperCase());
            }
            // Check if the item contains only special characters
            else if (itemStr.split('').every(char => isSpecialChar(char))) {
                specialCharacters.push(itemStr);
            }
            // Handle mixed content (like "ABcD")
            else {
                // Check if it's primarily alphabetic with some mixed case
                let hasAlpha = false;
                let hasOther = false;
                
                for (let char of itemStr) {
                    if (isAlpha(char)) {
                        hasAlpha = true;
                    } else if (isSpecialChar(char)) {
                        hasOther = true;
                    }
                }
                
                // If it's primarily alphabetic, treat as alphabet
                if (hasAlpha && !hasOther) {
                    alphabets.push(itemStr.toUpperCase());
                }
                // If it has special characters, treat as special
                else if (hasOther) {
                    specialCharacters.push(itemStr);
                }
            }
        }
        
        // Create concatenation string
        const concatString = createConcatString(alphabets);
        
        // Prepare response
        const response = {
            is_success: true,
            user_id: USER_DATA.user_id,
            email: USER_DATA.email,
            roll_number: USER_DATA.roll_number,
            odd_numbers: oddNumbers,
            even_numbers: evenNumbers,
            alphabets: alphabets,
            special_characters: specialCharacters,
            sum: sum.toString(),
            concat_string: concatString
        };
        
        res.status(200).json(response);
        
    } catch (error) {
        console.error('Error processing request:', error);
        res.status(500).json({
            is_success: false,
            error: "Internal server error"
        });
    }
});

// GET route for testing
app.get('/bfhl', (req, res) => {
    res.status(200).json({
        operation_code: 1
    });
});

// Health check route
app.get('/', (req, res) => {
    res.json({
        message: "BFHL API is running",
        endpoints: {
            post: "/bfhl",
            get: "/bfhl"
        }
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        is_success: false,
        error: "Something went wrong!"
    });
});

// Handle 404
app.use('*', (req, res) => {
    res.status(404).json({
        is_success: false,
        error: "Route not found"
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`POST endpoint: http://localhost:${PORT}/bfhl`);
});

module.exports = app;
