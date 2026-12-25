import nodemailer from "nodemailer";

interface EnquiryEmailOptions {
  subject: string;
  text: string;
}

export async function sendEnquiryEmail({
  subject,
  text,
}: EnquiryEmailOptions) {
  const gmailUser = process.env.GMAIL_USER;
  const gmailPassword = process.env.GMAIL_APP_PASSWORD;
  const recipient = process.env.ENQUIRY_TO_EMAIL;

  if (!gmailUser || !gmailPassword || !recipient) {
    throw new Error("Email environment variables are missing.");
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: gmailUser,
      pass: gmailPassword,
    },
  });

  return transporter.sendMail({
    from: `"ZUNOOO Website" <${gmailUser}>`,
    to: recipient,
    subject,
    text,
  });
}