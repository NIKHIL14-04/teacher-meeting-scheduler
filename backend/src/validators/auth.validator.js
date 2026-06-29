import { body } from "express-validator";

export const updateRoleValidator = [
  body("role")
    .trim()
    .notEmpty()
    .withMessage("Role is required")
    .isIn(["teacher", "candidate"])
    .withMessage("Invalid role"),
];