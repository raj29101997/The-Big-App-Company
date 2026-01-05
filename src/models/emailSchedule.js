import mongoose from "mongoose";

const emailScheduleSchema = new mongoose.Schema(
  {
    to: String,
    subject: String,
    body: String,
    scheduledAt: Date,
    status: {
      type: String,
      enum: ["SCHEDULED", "SENT", "FAILED"],
      default: "SCHEDULED"
    },
    failureReason: String,
    jobId: String
  },
  { timestamps: true }
);

export default mongoose.model("EmailSchedule", emailScheduleSchema);
