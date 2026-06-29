import express from "express";
import authController from "../controllers/auth.controller.js";
import auth from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/google", authController.googleLogin);

router.get(
  "/google/callback",
  authController.googleCallback
);

router.get(
  "/me",
  auth,
  authController.getMe
);

router.post(
  "/logout",
  auth,
  authController.logout
);

export default router;