import type { NextApiRequest, NextApiResponse } from "next";
import nodemailer from "nodemailer";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const { name, email, phone, message, service, address } = req.body;

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || "587"),
  secure: false, // MUST be false for STARTTLS
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
  tls: {
    ciphers: "SSLv3", // Sometimes needed to force STARTTLS for Office365
  },
});


  try {
    // Verify transporter
    await transporter.verify();

    const mailOptions = {
      from: `"JBS Website" <${process.env.EMAIL_USER}>`,
      to: "info@jbsconsulting.co",
      subject: "New Contact Form Submission",
      html: `
        <h3>New Form Submission</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Address:</strong> ${address || "N/A"}</p>
        <p><strong>Service:</strong> ${service}</p>
        <p><strong>Message:</strong><br/> ${message}</p>
      `,
    };

    await transporter.sendMail(mailOptions);

    return res.status(200).json({ message: "Email sent successfully" });
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error("Error sending email:", error);
      return res.status(500).json({
        message: "Email failed",
        error: error.message,
      });
    }

    // fallback if it's not an instance of Error
    console.error("Unknown error sending email:", error);
    return res.status(500).json({
      message: "Email failed",
      error: "An unknown error occurred",
    });
  }
}
