import dotenv from "dotenv";
dotenv.config();

const { REDIS_HOST, REDIS_PORT } = process.env

export const redisConnection = {
  host: REDIS_HOST,
  port: REDIS_PORT
};
