# BFHL API Deployment Guide

## Step-by-Step Instructions

### 1. Update Your Personal Details

Before deploying, update the following in `index.js`:

```javascript
const USER_DATA = {
    user_id: "your_full_name_ddmmyyyy", // Example: "john_doe_17091999"
    email: "your_email@domain.com",
    roll_number: "YOUR_ROLL_NUMBER"
};
```

**Important**: 
- `user_id` format: full_name_ddmmyyyy (all lowercase)
- Use your actual birth date in ddmmyyyy format
- Replace spaces in name with underscores

### 2. Test Locally (Optional)

```bash
npm install
npm start
```

The server will start on `http://localhost:3000`

### 3. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: BFHL API implementation"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/bfhl-api.git
git push -u origin main
```

### 4. Deploy to Vercel

#### Option A: Using Vercel CLI
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

#### Option B: Using Vercel Dashboard
1. Go to [vercel.com](https://vercel.com)
2. Sign up/login with GitHub
3. Click "New Project"
4. Import your GitHub repository
5. Configure:
   - Framework Preset: Other
   - Build Command: (leave empty)
   - Output Directory: (leave empty)
   - Install Command: npm install
6. Click "Deploy"

### 5. Test Your Deployed API

Your API will be available at: `https://your-project-name.vercel.app/bfhl`

Test with:
```bash
curl -X POST https://your-project-name.vercel.app/bfhl \
  -H "Content-Type: application/json" \
  -d '{"data": ["a", "1", "334", "4", "R", "$"]}'
```

### 6. Submit Your API

1. Copy your deployed API URL (should end with `/bfhl`)
2. Submit at: https://forms.office.com/r/ZeVpUYp3zV

## API Endpoints

- **POST** `/bfhl` - Main processing endpoint
- **GET** `/bfhl` - Returns operation_code: 1

## Example Request/Response

**Request:**
```json
{
  "data": ["a", "1", "334", "4", "R", "$"]
}
```

**Response:**
```json
{
  "is_success": true,
  "user_id": "your_name_17091999",
  "email": "your_email@domain.com",
  "roll_number": "YOUR_ROLL",
  "odd_numbers": ["1"],
  "even_numbers": ["334", "4"],
  "alphabets": ["A", "R"],
  "special_characters": ["$"],
  "sum": "339",
  "concat_string": "Ra"
}
```

## Troubleshooting

- Ensure `vercel.json` is present for proper routing
- Check build logs if deployment fails
- Verify your personal details are updated in the code
- Test locally before deploying
