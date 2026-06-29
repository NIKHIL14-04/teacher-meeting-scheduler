import { body } from "express-validator";

export const createMeetingValidator = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Meeting title is required"),

  body("teacher")
    .notEmpty()
    .withMessage("Teacher is required")
    .isMongoId()
    .withMessage("Invalid Teacher Id"),

  body("participants")
    .isArray({ min: 1 })
    .withMessage("At least one participant is required"),

  body("participants.*.candidate")
    .isMongoId()
    .withMessage("Invalid Candidate Id"),

  body("startTime")
    .notEmpty()
    .withMessage("Start time is required")
    .isISO8601()
    .withMessage("Invalid Start Time"),

  body("endTime")
    .notEmpty()
    .withMessage("End time is required")
    .isISO8601()
    .withMessage("Invalid End Time"),

  body("description")
    .optional()
    .isString()
];