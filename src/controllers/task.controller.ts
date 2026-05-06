import { Request, Response, NextFunction } from 'express';
import * as taskService from '../services/task.service'; // Importamos todo como un objeto

export const getAllTasks = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user.id; // Extraído por el authMiddleware
    const tasks = await taskService.getAllTasks(userId);
    
    res.status(200).json({
      success: true,
      data: tasks
    });
  } catch (error) {
    next(error);
  }
};

export const createTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.user.id;
    const newTask = await taskService.createTask(req.body, userId);
    
    res.status(201).json({
      success: true,
      data: newTask
    });
  } catch (error) {
    next(error);
  }
};

export const updateTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const updatedTask = await taskService.updateTask(id, userId, req.body);
    
    res.status(200).json({
      success: true,
      data: updatedTask
    });
  } catch (error) {
    next(error);
  }
};

export const deleteTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    await taskService.deleteTask(id, userId);
    
    res.status(204).send(); // No Content
  } catch (error) {
    next(error);
  }
};