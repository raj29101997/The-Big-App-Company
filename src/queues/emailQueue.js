import { Queue } from "bullmq";
import dotenv from "dotenv";
dotenv.config()

const { REDIS_HOST, REDIS_PORT } = process.env

export const emailQueue = new Queue("email-queue", {
  connection: {
    host: REDIS_HOST,
    port: REDIS_PORT
  }
});

