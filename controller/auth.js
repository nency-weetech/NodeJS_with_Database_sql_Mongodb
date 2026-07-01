// const User = require('../models/user');
// const bcrypt = require('bcryptjs');
// const jwt = require('jsonwebtoken');

import User from "../models/user.js";
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';


const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ success: false, error: "All fields are required" });
    }

    const existingUser = await User.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ success: false, error: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      username,
      email,
      password: hashedPassword
    });

    res.status(201).json({
      success: true,
      message: "User registered successfully!",
      userId: user.id
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};


const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ success: false, error: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, error: "Invalid credentials" });
    }

    const option = {
        http : true,
        secure : true
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET ,
      { expiresIn: '1d' }
    );

    res.status(200)
    .cookie('Token', token, option)
    .json({
      success: true,
      message: "Logged in successfully!",
      token: token 
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

const logout = async (req, res) => {
  try {

    res.cookie('token', 'none', {
      expires: new Date(Date.now() - 10 * 1000), 
      httpOnly: true, 
      secure: process.env.NODE_ENV === 'production' 
    });

    res.status(200).json({
      success: true,
      message: "User logged out successfully. Cookie cleared!"
    });
  } catch (error) {
    console.error("Logout Error:", error.message);
    res.status(500).json({ success: false, error: "Server Error during logout" });
  }
};


export { register, login, logout};