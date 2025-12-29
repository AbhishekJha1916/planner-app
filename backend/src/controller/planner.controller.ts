import { Response } from "express";
import Planner from "../models/Planner";
import { AuthRequest } from "../types/auth";

export const createOrUpdatePlanner = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const { date, tasks, notes } = req.body;

    const planner = await Planner.findOneAndUpdate(
      { user: (req.user as any).id, date },
      { tasks, notes },
      { upsert: true, new: true }
    );

    res.json(planner);
  } catch (error) {
    res.status(500).json({ message: "Failed to save planner" });
  }
};

export const getPlannerByDate = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const { date } = req.params;

    const planner = await Planner.findOne({
      user: (req.user as any).id,
      date,
    });

    res.json(planner);
  } catch (error) {
    res.status(500).json({ message: "Failed to get planner" });
  }
};