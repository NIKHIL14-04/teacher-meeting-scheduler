import express from "express";
import meetingController from "../controllers/meeting.controller.js";

import auth from "../middlewares/auth.middleware.js";
import validate from "../middlewares/validation.middleware.js";

import { createMeetingValidator } from "../validators/meeting.validator.js";

const router = express.Router();

// Dashboard
router.get("/dashboard", auth, meetingController.dashboard);

// Today's Meetings
router.get("/today", auth, meetingController.today);

// Upcoming Meetings
router.get("/upcoming", auth, meetingController.upcoming);

// Create Meeting
router.post(
    "/",
    auth,
    createMeetingValidator,
    validate,
    meetingController.create
);

// Get All Meetings
router.get("/", auth, meetingController.getAll);

// Get Meeting By Id
router.get("/:id", auth, meetingController.getById);

// Update Meeting
router.put("/:id", auth, meetingController.update);

// Update Status
router.patch("/:id/status", auth, meetingController.updateStatus);

// Delete Meeting
router.delete("/:id", auth, meetingController.delete);

export default router;