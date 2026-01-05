import EmailSchedule from "../models/EmailSchedule.js";
import { emailQueue } from "../queues/emailQueue.js";

export const createSchedule = async (req, res) => {
  const schedule = await EmailSchedule.create(req.body);
  const delay = new Date(schedule.scheduledAt) - Date.now();

  const job = await emailQueue.add(
    "send-email",
    { scheduleId: schedule._id },
    { delay, attempts: 3 }
  );

  schedule.jobId = job.id;
  await schedule.save();
  res.status(201).json(schedule);
};

export const getSchedule = async (req, res) => {
  const schedule = await EmailSchedule.findById(req.params.id);
  res.json(schedule);
};

export const listSchedules = async (req, res) => {
  const schedules = await EmailSchedule.find();
  res.json(schedules);
};

export const updateSchedule = async (req, res) => {
  const schedule = await EmailSchedule.findById(req.params.id);

  if (schedule.jobId) {
    const job = await emailQueue.getJob(schedule.jobId);
    if (job) await job.remove();
  }

  Object.assign(schedule, req.body);
  schedule.status = "SCHEDULED";

  const delay = new Date(schedule.scheduledAt) - Date.now();

  const newJob = await emailQueue.add(
    "send-email",
    { scheduleId: schedule._id },
    { delay }
  );

  schedule.jobId = newJob.id;
  await schedule.save();

  res.json(schedule);
};

export const deleteSchedule = async (req, res) => {
  const schedule = await EmailSchedule.findById(req.params.id);

  if (schedule.jobId) {
    const job = await emailQueue.getJob(schedule.jobId);
    if (job) await job.remove();
  }

  await schedule.deleteOne();
  res.json({ message: "Deleted" });
};

export const failedSchedules = async (req, res) => {
  const now = new Date();

  const failed = await EmailSchedule.find({
    $or: [
      { status: "FAILED" },
      { status: "SCHEDULED", scheduledAt: { $lt: now } }
    ]
  });

  res.json(failed);
};
