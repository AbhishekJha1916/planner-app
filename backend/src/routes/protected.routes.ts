import express from "express";
import authMiddleware from "../middlewares/auth.middleware";
import { AuthRequest } from "../types/auth";

const router = express.Router();

router.get("/profile", authMiddleware, (req: AuthRequest, res) => {
  res.json({
    message: "You are authorized to access this protected route.",
    user: req.user
  });
});

export default router;