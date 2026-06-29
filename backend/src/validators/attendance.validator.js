import { body } from "express-validator";

export const attendanceValidator = [
  body("meetingId")
    .notEmpty()
    .withMessage("Meeting ID is required")
    .isMongoId()
    .withMessage("Invalid Meeting ID"),

  body("candidateId")
    .notEmpty()
    .withMessage("Candidate ID is required")
    .isMongoId()
    .withMessage("Invalid Candidate ID"),

  body("status")
    .notEmpty()
    .withMessage("Attendance status is required")
    .isIn([
      "Present",
      "Absent",
      "Late",
      "Left Early",
    ])
    .withMessage("Invalid attendance status"),
];