import { Response } from "express";
import Todo from "../models/Todo";
import { AuthRequest } from "../types/auth";
import mongoose from "mongoose";

export const createTodo = async (req: AuthRequest, res: Response) => {
  try {
    const { title } = req.body;

    const todo = await Todo.create({
      title,
      user: (req.user as any).id,
    });

    res.status(201).json(todo);
  } catch (error) {
    res.status(500).json({ message: "Failed to create todo" });
  }
};

export const getTodos = async (req: AuthRequest, res: Response) => {
  try {
    const todos = await Todo.find({ user: (req.user as any).id }).sort({ createdAt: -1 });
    res.json(todos);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch todos" });
  }
};

export const updateTodo = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    const todo = await Todo.findOneAndUpdate(
      { _id: id, user: (req.user as any).id },
      req.body,
      { new: true }
    );

    res.json(todo);
  } catch (error) {
    res.status(500).json({ message: "Failed to update todo" });
  }
};

export const deleteTodo = async (req: AuthRequest, res: Response) => {
  try {
    const { id } = req.params;
    await Todo.findOneAndDelete({ _id: id, user: (req.user as any).id });
    res.json({ message: "Todo deleted" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete todo" });
  }
};