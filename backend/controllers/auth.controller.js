const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const buildToken = (user) => jwt.sign(
  { id: user._id, username: user.username, role: user.role },
  process.env.JWT_SECRET,
  { expiresIn: '8h' }
);

const buildAuthResponse = (user) => ({
  token: buildToken(user),
  user: {
    id: user._id,
    username: user.username,
    role: user.role
  }
});

exports.register = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'A felhasználónév és a jelszó kötelező.' });
    }

    const normalizedUsername = username.trim();
    if (normalizedUsername.length < 3) {
      return res.status(400).json({ message: 'A felhasználónév legalább 3 karakter legyen.' });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: 'A jelszó legalább 6 karakter legyen.' });
    }

    const existingUser = await User.findOne({ username: normalizedUsername });
    if (existingUser) {
      return res.status(409).json({ message: 'Ez a felhasználónév már foglalt.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      username: normalizedUsername,
      password: hashedPassword,
      role: 'user'
    });

    return res.status(201).json(buildAuthResponse(user));
  } catch (error) {
    return res.status(500).json({ message: 'Szerverhiba a regisztráció során.' });
  }
};

exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'A felhasználónév és a jelszó kötelező.' });
    }

    const user = await User.findOne({ username: username.trim() });
    if (!user) {
      return res.status(401).json({ message: 'Hibás felhasználónév vagy jelszó.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Hibás felhasználónév vagy jelszó.' });
    }

    return res.json(buildAuthResponse(user));
  } catch (error) {
    return res.status(500).json({ message: 'Szerverhiba a bejelentkezés során.' });
  }
};

exports.me = async (req, res) => {
  return res.json({
    user: {
      id: req.user.id,
      username: req.user.username,
      role: req.user.role
    }
  });
};
