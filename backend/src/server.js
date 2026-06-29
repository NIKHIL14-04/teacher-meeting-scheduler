import dotenv from "dotenv";
dotenv.config();

console.log("SERVER CLIENT ID:", process.env.GOOGLE_CLIENT_ID);

import app from "./app.js";
import { connectDB } from "./config/index.js";
import startCronJobs from "./cron/scheduler.js";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`🚀 Server Running on http://localhost:${PORT}`);
  });
  startCronJobs();
};

startServer();