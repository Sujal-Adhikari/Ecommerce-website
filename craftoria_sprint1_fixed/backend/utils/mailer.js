import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

const transporter = nodemailer.createTransport({
  host: process.env.MAIL_HOST,
  port: Number(process.env.MAIL_PORT || 587),
  secure: false,
  auth: { user: process.env.MAIL_USER, pass: process.env.MAIL_PASS }
});

const FROM = process.env.MAIL_FROM || 'no-reply@craftoria.local';

export async function sendMail(to, subject, html) {
  return transporter.sendMail({ from: FROM, to, subject, html });
}

