import express from "express";
import authMiddleware from "../middlewares/auth.middleware";
import {
  createOrUpdatePlanner,
  getPlannerByDate,
} from "../controller/planner.controller";

const router = express.Router();

router.use(authMiddleware);

router.post("/", createOrUpdatePlanner);
router.get("/:date", getPlannerByDate);

export default router;