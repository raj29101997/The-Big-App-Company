import express from "express";
import dotenv from "dotenv";
// import { connectDB } from "

dotenv.config();
import {connectDB} from "./src/config/connection.js"

const app = express();
await connectDB();

app.use(express.json());

import scheduleRoutes from "./src/routes/scheduleRoutes.js";
app.use("/api/schedules", scheduleRoutes);

app.get("/",(req,res)=>{
  res.send("Hello World!")
})

app.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`)
);
