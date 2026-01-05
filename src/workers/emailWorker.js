import { Worker } from "bullmq";
import dotenv from "dotenv";
import EmailSchedule from "../models/EmailSchedule.js";
import { sendEmail } from "../services/emailService.js";
import { connectDB } from "../config/connection.js";

dotenv.config();
const {REDIS_HOST,REDIS_PORT} = process.env
await connectDB();

console.log("🚀 Email worker file loaded");

new Worker(
  "email-queue",
  async job => {
    console.log("🔥 JOB RECEIVED:", job.id, job.data);
    const schedule = await EmailSchedule.findById(job.data.scheduleId);

    try {
      await sendEmail({
        to: schedule.to,
        subject: schedule.subject,
        body: schedule.body
      });

      console.log("✅ Email sent to:", schedule.to);

      schedule.status = "SENT";
      await schedule.save();
    } catch (error) {
      schedule.status = "FAILED";
      schedule.failureReason = error.message;
      await schedule.save();
      throw error; // retry
    }
  },
  {
    connection: {
      host: REDIS_HOST,
      port: REDIS_PORT
    }
  }
);

console.log("📧 Email worker running...");
