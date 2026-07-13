const express  = require('express');
const { registerUser, login, refreshToken } = require('../controllers/authController');
const router = express.Router();


router.post('/register', registerUser)
router.post('/login',login)
router.post('/refresh-token', refreshToken)

module.exports = router