const express = require('express');
const path = require('path');
const fs = require('fs').promises;
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
require('dotenv').config();

const app = express();
const PORT = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Create transporter for sending emails
const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.EMAIL_USER, // Your Gmail address from .env
    pass: process.env.EMAIL_PASS  // Your Gmail app password from .env
  },
  tls: {
    rejectUnauthorized: false
  }
});

// Function to send email notification
async function sendEmailNotification(submission) {
  try {
    // Log environment variables for debugging (remove in production)
    console.log('EMAIL_USER:', process.env.EMAIL_USER);
    console.log('EMAIL_PASS:', process.env.EMAIL_PASS ? '**** (set)' : 'NOT SET');
    
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: 'oneabhirup@mail.com',
      subject: 'New Contact Form Submission',
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${submission.name}</p>
        <p><strong>Email:</strong> ${submission.email}</p>
        <p><strong>Phone:</strong> ${submission.phone || 'Not provided'}</p>
        <p><strong>Company:</strong> ${submission.company || 'Not provided'}</p>
        <p><strong>Message:</strong></p>
        <p>${submission.message}</p>
        <p><strong>Submitted at:</strong> ${new Date(submission.timestamp).toLocaleString()}</p>
      `
    };

    console.log('Sending email...');
    await transporter.sendMail(mailOptions);
    console.log('Email notification sent successfully');
  } catch (error) {
    console.error('Error sending email notification:', error);
    console.error('Error code:', error.code);
    console.error('Error command:', error.command);
  }
}

// Handle contact form submissions
app.post('/submit-contact', async (req, res) => {
  try {
    const { name, email, phone, company, message } = req.body;
    
    // Create submission object
    const submission = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      name,
      email,
      phone,
      company,
      message
    };
    
    // Read existing submissions
    let submissions = [];
    try {
      const data = await fs.readFile('submissions.json', 'utf8');
      submissions = JSON.parse(data);
    } catch (err) {
      // File doesn't exist yet, start with empty array
    }
    
    // Add new submission
    submissions.push(submission);
    
    // Save submissions to file
    await fs.writeFile('submissions.json', JSON.stringify(submissions, null, 2));
    
    // Send email notification
    console.log('New form submission received:', submission);
    await sendEmailNotification(submission);
    
    // Send success response
    res.json({ success: true, message: 'Thank you for your submission! Our team will reach out shortly.' });
  } catch (error) {
    console.error('Error saving submission:', error);
    res.status(500).json({ success: false, message: 'An error occurred. Please try again.' });
  }
});

// API routes (must be before static file serving)
// API endpoint to view submissions
app.get('/submissions', async (req, res) => {
  try {
    const data = await fs.readFile('submissions.json', 'utf8');
    const submissions = JSON.parse(data);
    console.log('Submissions fetched:', submissions.length);
    res.json(submissions);
  } catch (err) {
    console.error('Error reading submissions:', err);
    res.json([]);
  }
});

// Static file serving (after API routes)
app.use(express.static('.', {
  extensions: ['html']
}));

// Serve HTML pages
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/about', (req, res) => {
  res.sendFile(path.join(__dirname, 'about.html'));
});

app.get('/services', (req, res) => {
  res.sendFile(path.join(__dirname, 'services.html'));
});

app.get('/industries', (req, res) => {
  res.sendFile(path.join(__dirname, 'industries.html'));
});

app.get('/contact', (req, res) => {
  res.sendFile(path.join(__dirname, 'contact.html'));
});

app.get('/careers', (req, res) => {
  res.sendFile(path.join(__dirname, 'careers.html'));
});

app.get('/blog', (req, res) => {
  res.sendFile(path.join(__dirname, 'blog.html'));
});

app.get('/case-studies', (req, res) => {
  res.sendFile(path.join(__dirname, 'case-studies.html'));
});

app.get('/blog-updates', (req, res) => {
  res.sendFile(path.join(__dirname, 'blog-updates.html'));
});

app.get('/privacy', (req, res) => {
  res.sendFile(path.join(__dirname, 'privacy.html'));
});

// Serve submissions page
app.get('/admin/submissions', (req, res) => {
  res.sendFile(path.join(__dirname, 'submissions.html'));
});

// Fallback to serve HTML files without extension (must be last)
app.get('/:page', (req, res) => {
  const page = req.params.page;
  // Be more specific about which pages to serve
  const allowedPages = ['about', 'services', 'industries', 'contact', 'careers', 'blog', 'case-studies', 'blog-updates', 'privacy'];
  
  if (allowedPages.includes(page)) {
    res.sendFile(path.join(__dirname, `${page}.html`));
  } else {
    // Don't serve anything for unknown routes, let express handle it
    res.status(404).sendFile(path.join(__dirname, 'index.html'));
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  
  // Test email configuration on startup
  setTimeout(async () => {
    try {
      console.log('Testing email configuration...');
      console.log('EMAIL_USER:', process.env.EMAIL_USER);
      console.log('EMAIL_PASS:', process.env.EMAIL_PASS ? '**** (set)' : 'NOT SET');
      
      // Verify transporter configuration
      const verifyResult = await transporter.verify();
      console.log('Email transporter verified successfully:', verifyResult);
    } catch (error) {
      console.error('Email transporter verification failed:', error.message);
      console.error('This means emails will not be sent until the configuration is fixed.');
      console.error('Common issues:');
      console.error('1. Incorrect EMAIL_USER or EMAIL_PASS in .env file');
      console.error('2. Gmail 2-factor authentication not enabled');
      console.error('3. App password not generated correctly');
      console.error('4. Gmail security settings blocking access');
    }
  }, 2000);
});
