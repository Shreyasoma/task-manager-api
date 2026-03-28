const pool = require('../config/db');
const { validationResult } = require('express-validator');

// CREATE TASK
const createTask = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  const { title, description, priority } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO tasks (title, description, priority, user_id) 
             VALUES ($1, $2, $3, $4) 
             RETURNING *`,
      [title, description, priority || 'medium', req.user.id],
    );

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      task: result.rows[0],
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// GET ALL TASKS (admin sees all, user sees own)
const getAllTasks = async (req, res) => {
  try {
    let result;

    if (req.user.role === 'admin') {
      result = await pool.query(
        `SELECT tasks.*, users.name as owner_name, users.email as owner_email 
                 FROM tasks 
                 JOIN users ON tasks.user_id = users.id 
                 ORDER BY tasks.created_at DESC`,
      );
    } else {
      result = await pool.query(
        `SELECT * FROM tasks 
                 WHERE user_id = $1 
                 ORDER BY created_at DESC`,
        [req.user.id],
      );
    }

    res.status(200).json({
      success: true,
      count: result.rows.length,
      tasks: result.rows,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// GET SINGLE TASK
const getTaskById = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query('SELECT * FROM tasks WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: 'Task not found' });
    }

    const task = result.rows[0];

    // Users can only view their own tasks
    if (req.user.role !== 'admin' && task.user_id !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    res.status(200).json({ success: true, task });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// UPDATE TASK
const updateTask = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  const { id } = req.params;
  const { title, description, status, priority } = req.body;

  try {
    const existing = await pool.query('SELECT * FROM tasks WHERE id = $1', [
      id,
    ]);

    if (existing.rows.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: 'Task not found' });
    }

    const task = existing.rows[0];

    // Users can only update their own tasks
    if (req.user.role !== 'admin' && task.user_id !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    const result = await pool.query(
      `UPDATE tasks 
             SET title = $1, description = $2, status = $3, priority = $4, updated_at = NOW()
             WHERE id = $5 
             RETURNING *`,
      [
        title || task.title,
        description || task.description,
        status || task.status,
        priority || task.priority,
        id,
      ],
    );

    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      task: result.rows[0],
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// DELETE TASK
const deleteTask = async (req, res) => {
  const { id } = req.params;

  try {
    const existing = await pool.query('SELECT * FROM tasks WHERE id = $1', [
      id,
    ]);

    if (existing.rows.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: 'Task not found' });
    }

    const task = existing.rows[0];

    // Users can only delete their own tasks
    if (req.user.role !== 'admin' && task.user_id !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    await pool.query('DELETE FROM tasks WHERE id = $1', [id]);

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
};
