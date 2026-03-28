const router = require('express').Router();
const {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
} = require('../controllers/task.controller');
const {
  createTaskValidator,
  updateTaskValidator,
} = require('../validators/task.validator');
const { protect } = require('../middleware/auth.middleware');

// All task routes are protected
router.use(protect);

// POST /api/v1/tasks
router.post('/', createTaskValidator, createTask);

// GET /api/v1/tasks
router.get('/', getAllTasks);

// GET /api/v1/tasks/:id
router.get('/:id', getTaskById);

// PUT /api/v1/tasks/:id
router.put('/:id', updateTaskValidator, updateTask);

// DELETE /api/v1/tasks/:id
router.delete('/:id', deleteTask);

module.exports = router;
