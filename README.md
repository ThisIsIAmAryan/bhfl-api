# BFHL API

A REST API built with Node.js and Express that processes arrays and returns categorized data.

## Features

- Separates numbers into odd and even arrays
- Extracts and uppercases alphabetic characters
- Identifies special characters
- Calculates sum of all numbers
- Creates concatenated string with alternating case

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Update user details in `index.js`:
   - Replace `user_id` with your full_name_ddmmyyyy format
   - Replace `email` with your email address
   - Replace `roll_number` with your college roll number

## Usage

### Development
```bash
npm run dev
```

### Production
```bash
npm start
```

## API Endpoints

### POST /bfhl
Processes an array of mixed data types.

**Request Body:**
```json
{
  "data": ["a", "1", "334", "4", "R", "$"]
}
```

**Response:**
```json
{
  "is_success": true,
  "user_id": "john_doe_17091999",
  "email": "john@xyz.com",
  "roll_number": "ABCD123",
  "odd_numbers": ["1"],
  "even_numbers": ["334", "4"],
  "alphabets": ["A", "R"],
  "special_characters": ["$"],
  "sum": "339",
  "concat_string": "Ra"
}
```

### GET /bfhl
Returns operation code for testing.

**Response:**
```json
{
  "operation_code": 1
}
```

## Deployment

### Vercel Deployment

1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

3. Follow the prompts to deploy your API

### Environment Variables

No environment variables are required for basic functionality.

## Testing

You can test the API using tools like Postman, curl, or any HTTP client.

Example curl request:
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"data": ["a", "1", "334", "4", "R", "$"]}'
```

## License

MIT
