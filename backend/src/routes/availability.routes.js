import express from "express";

import availabilityController from "../controllers/availability.controller.js";

import auth from "../middlewares/auth.middleware.js";
import validate from "../middlewares/validation.middleware.js";

import { availabilityValidator } from "../validators/availability.validator.js";

const router = express.Router();

router.post(
  "/",
  auth,
  availabilityValidator,
  validate,
  availabilityController.save
);

router.get(
  "/",
  auth,
  availabilityController.get
);

router.put(
  "/:id",
  auth,
  availabilityController.update
);

router.delete(
  "/:id",
  auth,
  availabilityController.delete
);

export default router;