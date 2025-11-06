// routes/api.js
const express = require('express');
const nodemailer = require('nodemailer');
const router = express.Router();

// GET /api/health - returns a simple status object
router.get('/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// GET /api/projects - placeholder JSON list of projects
router.get('/projects', (req, res) => {
  // Placeholder data — replace or connect to a real data source
  res.json([
    { id: 1, title: 'Portfolio site', description: 'Showcase of projects' },
    { id: 2, title: 'Project X', description: 'A cool project' },
    { id: 3, title: 'Project Y', description: 'Another interesting project' }
  ]);
});

// Example of a POST endpoint (requires express.json() middleware in index.js)
router.post('/submit-form', (req, res) => {
  const { name, email, message } = req.body;
  // In a real application, you would save this data to a database or send an email
  console.log('Received form submission:', { name, email, message });
  res.status(200).json({ message: 'Form submitted successfully!', data: { name, email, message } });
});

// POST /api/contact - handle contact form submissions
router.post('/contact', async (req, res) => {
  const { name, email, message } = req.body;

  // Validate input
  if (!name || !email || !message) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  // Email validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: 'Invalid email address' });
  }

  try {
    // Build transporter options from environment variables
    const host = process.env.EMAIL_HOST;
    const port = process.env.EMAIL_PORT ? parseInt(process.env.EMAIL_PORT, 10) : undefined;
    const secure = process.env.EMAIL_SECURE === 'true' || (port === 465);
    const user = process.env.EMAIL_USER;
    const pass = process.env.EMAIL_PASS;

    let transporter;

    if (user && pass) {
      // Use provided SMTP credentials (Gmail App Password, Mailgun SMTP, etc.)
      transporter = nodemailer.createTransport({
        host: host || 'smtp.gmail.com',
        port: port || 465,
        secure: secure, // true for 465, false for other ports
        auth: { user, pass },
      });
    } else {
      // Fall back to Ethereal test account when no credentials are provided
      console.warn('No EMAIL_USER/PASS provided — creating Ethereal test account for development');
      const testAccount = await nodemailer.createTestAccount();
      transporter = nodemailer.createTransport({
        host: testAccount.smtp.host,
        port: testAccount.smtp.port,
        secure: testAccount.smtp.secure,
        auth: { user: testAccount.user, pass: testAccount.pass },
      });
    }

    // Verify transporter before sending
    await transporter.verify();

    // Email options
    const mailOptions = {
      from: `"Portfolio Contact Form" <${process.env.EMAIL_FROM || user || 'no-reply@example.com'}>`,
      to: process.env.CONTACT_EMAIL || process.env.EMAIL_TO || 'omkarbahirat@example.com',
      subject: `New Contact Form Message from ${name}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
      replyTo: email,
    };

    // Send email
    const info = await transporter.sendMail(mailOptions);

    console.log('Message sent: %s', info.messageId);
    const preview = nodemailer.getTestMessageUrl(info);
    if (preview) console.log('Preview URL: %s', preview);

    res.status(200).json({ 
      message: 'Message sent successfully!',
      previewUrl: preview || null,
    });
  } catch (error) {
    console.error('Error sending email:', error && error.message ? error.message : error);
    res.status(500).json({ message: 'Failed to send message. Please try again later.' });
  }
});

module.exports = router;