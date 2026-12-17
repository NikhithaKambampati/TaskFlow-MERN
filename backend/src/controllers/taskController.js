import mongoose from 'mongoose';
import Task from '../models/Task.js';
import { validateTaskInput } from '../utils/taskValidation.js';

const isValidId = (id) => mongoose.isValidObjectId(id);

export async function getTasks(req, res, next) {
  try {
    const { search = '', status, priority } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (search.trim()) {
      const safeSearch = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      filter.$or = [
        { title: { $regex: safeSearch, $options: 'i' } },
        { description: { $regex: safeSearch, $options: 'i' } }
      ];
    }
    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: tasks.length, data: tasks });
  } catch (error) { next(error); }
}

export async function getTask(req, res, next) {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid task ID.' });
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: 'Task not found.' });
    res.json({ success: true, data: task });
  } catch (error) { next(error); }
}

export async function createTask(req, res, next) {
  try {
    const errors = validateTaskInput(req.body);
    if (errors.length) return res.status(400).json({ success: false, message: errors[0], errors });
    const task = await Task.create({
      title: req.body.title.trim(),
      description: req.body.description?.trim() ?? '',
      priority: req.body.priority ?? 'Medium',
      status: req.body.status ?? 'Pending',
      dueDate: req.body.dueDate || null
    });
    res.status(201).json({ success: true, data: task });
  } catch (error) { next(error); }
}

export async function updateTask(req, res, next) {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid task ID.' });
    const errors = validateTaskInput(req.body, { partial: true });
    if (errors.length) return res.status(400).json({ success: false, message: errors[0], errors });
    const allowed = ['title', 'description', 'priority', 'status', 'dueDate'];
    const updates = {};
    for (const key of allowed) {
      if (Object.hasOwn(req.body, key)) updates[key] = req.body[key];
    }
    if (typeof updates.title === 'string') updates.title = updates.title.trim();
    if (typeof updates.description === 'string') updates.description = updates.description.trim();
    if (updates.dueDate === '') updates.dueDate = null;
    const task = await Task.findByIdAndUpdate(req.params.id, updates, {
      new: true, runValidators: true
    });
    if (!task) return res.status(404).json({ success: false, message: 'Task not found.' });
    res.json({ success: true, data: task });
  } catch (error) { next(error); }
}

export async function deleteTask(req, res, next) {
  try {
    if (!isValidId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid task ID.' });
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: 'Task not found.' });
    res.json({ success: true, message: 'Task deleted successfully.' });
  } catch (error) { next(error); }
}
