require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');

const connectDB = require('./config/db');
const authRoutes = require('./routes/auth.routes');
const productRoutes = require('./routes/product.routes');
const userRoutes = require('./routes/user.routes');
const User = require('./models/User');
const Product = require('./models/Product');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'AutoStock Pro backend működik.' });
});

const seedDefaultData = async () => {
  const adminExists = await User.findOne({ username: 'admin' });
  if (!adminExists) {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await User.create({ username: 'admin', password: hashedPassword, role: 'admin' });
    console.log('Demo admin felhasználó létrehozva: admin / admin123');
  } else if (adminExists.role !== 'admin') {
    adminExists.role = 'admin';
    await adminExists.save();
    console.log('A demo admin jogosultsága frissítve lett.');
  }

  const productsCount = await Product.countDocuments();
  if (productsCount === 0) {
    await Product.insertMany([
      {
        name: 'Bosch olajszűrő',
        partNumber: 'BOS-OF-102',
        category: 'Szűrők',
        brand: 'Bosch',
        vehicleCompatibility: 'Opel Astra H 1.6',
        price: 4590,
        quantity: 12,
        minStock: 5,
        location: 'A-12',
        supplier: 'AutoParts Hungary'
      },
      {
        name: 'Brembo első fékbetét',
        partNumber: 'BRE-FB-220',
        category: 'Fékalkatrészek',
        brand: 'Brembo',
        vehicleCompatibility: 'Volkswagen Golf V',
        price: 18990,
        quantity: 3,
        minStock: 4,
        location: 'B-04',
        supplier: 'EuroBrake Kft.'
      },
      {
        name: 'NGK gyújtógyertya',
        partNumber: 'NGK-SP-14',
        category: 'Motoralkatrészek',
        brand: 'NGK',
        vehicleCompatibility: 'Suzuki Swift 1.3',
        price: 2790,
        quantity: 20,
        minStock: 8,
        location: 'A-07',
        supplier: 'MotorLine'
      },
      {
        name: 'Hella H7 izzó',
        partNumber: 'HEL-H7-01',
        category: 'Világítás',
        brand: 'Hella',
        vehicleCompatibility: 'Univerzális',
        price: 3490,
        quantity: 0,
        minStock: 5,
        location: 'C-10',
        supplier: 'LightAuto'
      },
      {
        name: 'SKF kerékcsapágy',
        partNumber: 'SKF-WB-77',
        category: 'Futómű',
        brand: 'SKF',
        vehicleCompatibility: 'Ford Focus II',
        price: 22490,
        quantity: 6,
        minStock: 3,
        location: 'D-03',
        supplier: 'BearingPro'
      },
      {
        name: 'Valeo pollenszűrő',
        partNumber: 'VAL-CF-09',
        category: 'Szűrők',
        brand: 'Valeo',
        vehicleCompatibility: 'Renault Megane III',
        price: 5290,
        quantity: 2,
        minStock: 4,
        location: 'A-15',
        supplier: 'AutoClima'
      }
    ]);
    console.log('Minta autóalkatrészek feltöltve.');
  }
};

const startServer = async () => {
  await connectDB();
  await seedDefaultData();
  app.listen(PORT, () => {
    console.log(`A szerver fut a ${PORT} porton.`);
  });
};

startServer();
