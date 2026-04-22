const User = require('../models/User');

exports.getUsers = async (req, res) => {
  try {
    const users = await User.find({}, { password: 0 }).sort({ createdAt: -1 });
    return res.json(users);
  } catch (error) {
    return res.status(500).json({ message: 'A felhasználók lekérése sikertelen.' });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    if (req.user.id === id) {
      return res.status(400).json({ message: 'A saját admin fiók nem törölhető.' });
    }

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: 'A felhasználó nem található.' });
    }

    if (user.role === 'admin') {
      return res.status(403).json({ message: 'Admin jogosultságú felhasználó nem törölhető.' });
    }

    await User.findByIdAndDelete(id);
    return res.json({ message: 'A felhasználó törölve lett.' });
  } catch (error) {
    return res.status(500).json({ message: 'A felhasználó törlése sikertelen.' });
  }
};
