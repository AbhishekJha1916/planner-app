import mongoose, { Schema, Document } from "mongoose";

export interface IPlanner extends Document {
  user: mongoose.Types.ObjectId;
  date: string; // YYYY-MM-DD
  tasks: string[];
  notes?: string;
  createdAt: Date;
}

const PlannerSchema = new Schema<IPlanner>({
  user: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  date: {
    type: String,
    required: true,
  },
  tasks: {
    type: [String],
    default: [],
  },
  notes: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model<IPlanner>("Planner", PlannerSchema);