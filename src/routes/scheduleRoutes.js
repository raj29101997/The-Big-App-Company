import express from "express";
import {
  createSchedule,
  getSchedule,
  listSchedules,
  updateSchedule,
  deleteSchedule,
  failedSchedules
} from "../controllers/scheduleController.js";

const router = express.Router();

router.post("/createschedule", createSchedule);
router.get("/listschedule", listSchedules);
router.get("/failedschedule", failedSchedules);
router.get("/getschedule/:id", getSchedule);
router.put("/updateschedule/:id", updateSchedule);
router.delete("/deleteschedule/:id", deleteSchedule);

export default router;
