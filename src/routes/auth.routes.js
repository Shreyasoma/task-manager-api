const router = require('express').Router();
const { register, login } = require('../controllers/auth.controller');
const {
  registerValidator,
  loginValidator,
} = require('../validators/auth.validator');

// POST /api/v1/auth/register
router.post('/register', registerValidator, register);

// POST /api/v1/auth/login
router.post('/login', loginValidator, login);

module.exports = router;
