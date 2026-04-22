const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth.middleware');
const adminMiddleware = require('../middleware/admin.middleware');
const { getProducts, createProduct, deleteProduct, purchaseProduct } = require('../controllers/product.controller');

router.get('/', authMiddleware, getProducts);
router.post('/', authMiddleware, adminMiddleware, createProduct);
router.delete('/:id', authMiddleware, adminMiddleware, deleteProduct);
router.post('/:id/purchase', authMiddleware, purchaseProduct);

module.exports = router;
