import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, subject, phone, message } = req.body;

  try {
    const data = await resend.emails.send({
      from: 'Contact Form <onboarding@resend.dev>', 
      to: 'your-personal-gmail@gmail.com', // Change this to your Gmail
      subject: `New Enquiry: ${subject}`,
      reply_to: email,
      html: `
        <div style="font-family: sans-serif; line-height: 1.5;">
          <h2>New Website Enquiry</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <hr />
          <p><strong>Message:</strong></p>
          <p>${message}</p>
        </div>
      `,
    });

    return res.status(200).json({ success: true, id: data.id });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: 'Failed to send email' });
  }
}