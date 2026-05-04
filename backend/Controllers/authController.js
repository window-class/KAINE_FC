import User from '../models/User.js';
import jwt from 'jsonwebtoken';

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE
  });
};

// Register
export const register = async (req, res) => {
  try {
    const { u_Name, u_Password } = req.body;

    if (!u_Name || !u_Password) {
      return res.status(400).json({ message: 'Please provide username and password' });
    }

    let user = await User.findOne({ u_Name });
    if (user) {
      return res.status(400).json({ message: 'Username already exists' });
    }

    user = new User({ u_Name, u_Password });
    await user.save();

    const token = generateToken(user._id);

    res.status(201).json({
      success: true,
      token,
      user: { id: user._id, u_Name: user.u_Name }
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Login
export const login = async (req, res) => {
  try {
    const { u_Name, u_Password } = req.body;

    if (!u_Name || !u_Password) {
      return res.status(400).json({ message: 'Please provide username and password' });
    }

    const user = await User.findOne({ u_Name }).select('+u_Password');
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const isMatch = await user.matchPassword(u_Password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = generateToken(user._id);

    res.status(200).json({
      success: true,
      token,
      user: { id: user._id, u_Name: user.u_Name }
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// Get current user
export const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    res.status(200).json({ success: true, user });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};