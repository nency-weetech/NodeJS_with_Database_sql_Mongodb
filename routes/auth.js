// const express = require('express');
// const { register, login } = require('../controllers/auth');
// const router = express.Router();

import express from 'express';
import {register, login, logout} from '../controller/auth.js';

const router = express.Router();

router.post('/auth/signup', register);
router.post('/auth/login', login);
router.get('/auth/logout', logout)
export default router;