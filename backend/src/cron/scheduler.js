import cron from "node-cron";
import reminderJob from "../jobs/reminder.job.js";

const startCronJobs = () => {

  cron.schedule("*/5 * * * *", async () => {

    console.log("Running Reminder Scheduler...");

    await reminderJob.execute();

  });

};

export default startCronJobs;