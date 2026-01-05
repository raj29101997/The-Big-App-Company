import nodemailer from "nodemailer";
import dotenv from "dotenv"
dotenv.config()

const { SMTP_HOST, SMTP_PORT, EMAIL_USER, EMAIL_PASS, EMAIL_FROM } = process.env

export const transporter = nodemailer.createTransport({
  host: SMTP_HOST,
  port: SMTP_PORT,
  secure: false,
  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASS
  }
});

export const sendEmail = async ({ to, subject, body }) => {
  const info = await transporter.sendMail({
    from: EMAIL_FROM,
    to,
    subject,
    text: body
  });

  console.log("📤 Email sent:", info.messageId);
  return info;
};
