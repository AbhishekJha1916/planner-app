import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.route";
import protectedRoutes from "./routes/protected.routes";
import todoRoutes from "./routes/todo.route";
import plannerRoutes from "./routes/planner.route";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/protected", protectedRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/todos", todoRoutes);
app.use("/api/planner", plannerRoutes);

app.get("/", (_req, res) => {
  res.send("Planner API running");
});


export default app;
