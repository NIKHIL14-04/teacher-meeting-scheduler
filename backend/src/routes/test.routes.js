import express from "express";
import reminderJob from "../jobs/reminder.job.js";

const router = express.Router();

router.get("/reminder", async (req, res) => {

  await reminderJob.execute();

  res.json({
    success: true,
    message: "Reminder Job Executed",
  });

});

export default router;