import express from "express";

import authRoutes from "./auth.routes.js";
import meetingRoutes from "./meeting.routes.js";
import availabilityRoutes from "./availability.routes.js";
import testRoutes from "./test.routes.js"

const router = express.Router();

router.use("/auth", authRoutes);

router.use("/meetings", meetingRoutes);

router.use("/availability", availabilityRoutes);
router.use("/test", testRoutes);

export default router;