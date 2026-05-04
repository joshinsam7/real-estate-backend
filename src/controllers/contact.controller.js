import emailService from '../services/emailService.js';

export async function sendContactEmail(req, res) {
  try {
    const { name, email, message } = req.body || {};

    console.log('Contact form submitted:', { name, email, message });

    emailService.sendEmail({
        to: '',
        subject: `New contact from ${name}`,
        text: `You have a new contact message from ${name} (${email}):\n\n${message}`,
    }); 

    return res.status(200).json({ success: true, message: 'Contact received' });
  } catch (err) {
    console.error('Error in sendContactEmail:', err);
    return res.status(500).json({ success: false, error: 'Internal server error' });
  }
}
