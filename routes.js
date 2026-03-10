const express = require('express');
const router = express.Router();
const service = require('./productService');

router.post('/products', (req, res) => {
    try {
        const { name, price } = req.body;
        const product = service.addProduct(name, price);
        res.status(201).json(product);
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

router.get('/products', (req, res) => {
    res.json(service.getAllProducts());
});

router.get('/products/:id', (req, res) => {
    const product = service.getProductById(parseInt(req.params.id));
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
});

router.put('/products/:id', (req, res) => {
    try {
        const { name, price } = req.body;
        const product = service.updateProduct(parseInt(req.params.id), name, price);
        if (!product) return res.status(404).json({ error: 'Product not found' });
        res.json(product);
    } catch (e) {
        res.status(400).json({ error: e.message });
    }
});

router.delete('/products/:id', (req, res) => {
    const deleted = service.deleteProduct(parseInt(req.params.id));
    if (!deleted) return res.status(404).json({ error: 'Product not found' });
    res.json({ message: 'Product deleted successfully' });
});

module.exports = router;