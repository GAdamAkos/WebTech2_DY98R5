const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth.middleware');
const { login, register, me } = require('../controllers/auth.controller');

router.post('/login', login);
router.post('/register', register);
router.get('/me', authMiddleware, me);

module.exports = router;
