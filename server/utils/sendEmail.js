const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
  // Check if SMTP options are configured
  const host = process.env.EMAIL_HOST;
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;

  if (!host || !user || !pass || user === 'mock_user' || pass === 'mock_pass') {
    console.log('----------------------------------------------------');
    console.log(`[MOCK EMAIL SENT]`);
    console.log(`To: ${options.email}`);
    console.log(`Subject: ${options.subject}`);
    console.log(`Message:\n${options.message}`);
    console.log('----------------------------------------------------');
    return true;
  }

  const transporter = nodemailer.createTransport({
    host: host,
    port: process.env.EMAIL_PORT || 2525,
    auth: {
      user: user,
      pass: pass,
    },
  });

  const message = {
    from: `${process.env.EMAIL_FROM || 'noreply@shopsphere.com'}`,
    to: options.email,
    subject: options.subject,
    text: options.message,
    html: options.html || `<p>${options.message}</p>`
  };

  const info = await transporter.sendMail(message);
  console.log(`Email sent: ${info.messageId}`);
};

module.exports = sendEmail;
