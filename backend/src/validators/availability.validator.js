import { body } from "express-validator";

export const availabilityValidator = [

  body("weeklySchedule")
    .isArray({ min: 1 })
    .withMessage("Weekly schedule is required"),

  body("weeklySchedule.*.day")
    .notEmpty()
    .withMessage("Day is required"),

  body("weeklySchedule.*.startTime")
    .notEmpty()
    .withMessage("Start time is required"),

  body("weeklySchedule.*.endTime")
    .notEmpty()
    .withMessage("End time is required"),

];