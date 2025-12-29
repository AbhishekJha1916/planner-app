import express from "express";
import authMiddleware from "../middlewares/auth.middleware";
import {
  createTodo,
  getTodos,
  updateTodo,
  deleteTodo,
} from "../controller/todo.controller";

const router = express.Router();

router.use(authMiddleware);

router.post("/", createTodo);
router.get("/", getTodos);
router.put("/:id", updateTodo);
router.delete("/:id", deleteTodo);

export default router;