import "dotenv/config";
import nodemailer from "nodemailer";
import { logger } from "../utils/logger";

async function testMail() {
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  try {
    const info = await transporter.sendMail({
      from: process.env.MAIL_FROM,
      to: process.env.ORDER_NOTIFICATION_EMAIL,
      subject: "Test Mail from Express Shop",
      text: "Wenn du diese Mail bekommst funktioniert dein SMTP Setup 🚀",
    });

    logger.info({ messageId: info.messageId }, "Test mail sent successfully");
  } catch (err) {
    logger.error({ err }, "Failed to send test mail");
  }
}

testMail();
