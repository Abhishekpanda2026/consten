# Consten Website with Contact Form Backend

This repository contains the Consten website with a Node.js backend to handle contact form submissions.

## Setup Instructions

1. Install Node.js (if not already installed):
   - Download from https://nodejs.org/
   - LTS version is recommended

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   npm start
   ```
   
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

4. Access the website:
   - Open your browser and go to http://localhost:3000

## Viewing Form Submissions

To view form submissions:
1. Go to http://localhost:3000/admin/submissions
2. All submissions will be displayed in a table
3. New submissions appear at the top of the list

## How It Works

- Contact form submissions are stored in `submissions.json`
- The backend uses Express.js to handle form submissions
- Form data is saved with timestamps
- Admin panel displays all submissions in a user-friendly format

## File Structure

- `server.js` - Main Node.js server file
- `submissions.json` - Stores form submissions (created automatically)
- `submissions.html` - Admin panel to view submissions
- `package.json` - Project dependencies and scripts

## Security Note

This is a basic implementation for demonstration purposes. For production use, consider:
- Adding authentication to the admin panel
- Implementing rate limiting
- Using a proper database instead of JSON file
- Adding input validation and sanitization
- Using HTTPS in production