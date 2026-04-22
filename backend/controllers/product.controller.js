const Product = require('../models/Product');

exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Az alkatrészek lekérése sikertelen.' });
  }
};

exports.createProduct = async (req, res) => {
  try {
    const {
      name,
      partNumber,
      category,
      brand,
      vehicleCompatibility,
      price,
      quantity,
      minStock,
      location,
      supplier
    } = req.body;

    const requiredFields = {
      name,
      partNumber,
      category,
      brand,
      vehicleCompatibility,
      price,
      quantity,
      minStock,
      location,
      supplier
    };

    const missingField = Object.values(requiredFields).some((value) => value === undefined || value === null || value === '');
    if (missingField) {
      return res.status(400).json({ message: 'Minden mező kitöltése kötelező.' });
    }

    const stringFields = { name, partNumber, category, brand, vehicleCompatibility, location, supplier };
    const invalidString = Object.values(stringFields).some((value) => typeof value !== 'string');
    if (invalidString) {
      return res.status(400).json({ message: 'A szöveges mezők csak karaktereket tartalmazhatnak.' });
    }

    if ([price, quantity, minStock].some((value) => Number.isNaN(Number(value)))) {
      return res.status(400).json({ message: 'Az ár, a készlet és a minimum készlet csak szám lehet.' });
    }

    if (Number(price) < 1 || Number(quantity) < 0 || Number(minStock) < 0) {
      return res.status(400).json({ message: 'Az ár legalább 1, a készlet és a minimum készlet pedig minimum 0 lehet.' });
    }

    const normalizedPartNumber = partNumber.trim().toUpperCase();
    const exists = await Product.findOne({ partNumber: normalizedPartNumber });
    if (exists) {
      return res.status(409).json({ message: 'Ezzel a cikkszámmal már létezik alkatrész a rendszerben.' });
    }

    const product = await Product.create({
      name: name.trim(),
      partNumber: normalizedPartNumber,
      category: category.trim(),
      brand: brand.trim(),
      vehicleCompatibility: vehicleCompatibility.trim(),
      price: Number(price),
      quantity: Number(quantity),
      minStock: Number(minStock),
      location: location.trim(),
      supplier: supplier.trim()
    });

    res.status(201).json(product);
  } catch (error) {
    if (error && error.code === 11000) {
      return res.status(409).json({ message: 'Ezzel a cikkszámmal már létezik alkatrész a rendszerben.' });
    }

    res.status(500).json({ message: 'Az alkatrész mentése sikertelen.' });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Az alkatrész nem található.' });
    }

    res.json({ message: 'Az alkatrész törölve lett.' });
  } catch (error) {
    res.status(500).json({ message: 'A törlés sikertelen.' });
  }
};

exports.purchaseProduct = async (req, res) => {
  try {
    const { quantity } = req.body;

    if (Number.isNaN(Number(quantity)) || Number(quantity) < 1) {
      return res.status(400).json({ message: 'A vásárlási darabszám legalább 1 legyen.' });
    }

    const amount = Number(quantity);
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Az alkatrész nem található.' });
    }

    if (product.quantity < amount) {
      return res.status(400).json({ message: 'Nincs elegendő készlet a vásárláshoz.' });
    }

    product.quantity -= amount;
    await product.save();

    return res.json({
      message: 'A vásárlás sikeresen rögzítve lett.',
      product
    });
  } catch (error) {
    return res.status(500).json({ message: 'A vásárlás sikertelen.' });
  }
};
