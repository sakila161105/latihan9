const Product = require('../models/products.model');

// GET /api/products
exports.getAllProducts = (req, res) => {
    Product.getAll((err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
};

// GET /api/products/:id
exports.getProductById = (req, res) => {
    Product.getById(req.params.id, (err, product) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!product) return res.status(404).json({ message: 'Produk tidak ditemukan' });
        res.json(product);
    });
};

// POST /api/products
exports.createProduct = (req, res) => {
    const { nama, deskripsi, harga, foto } = req.body;

    if (!nama || !deskripsi || !harga || !foto) {
        return res.status(400).json({ 
            message: 'nama, deskripsi, harga, dan foto wajib diisi' 
        });
    }

    Product.create(req.body, (err, created) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json(created);
    });
};

// PUT /api/products/:id
exports.updateProduct = (req, res) => {
    Product.update(req.params.id, req.body, (err, ok) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!ok) return res.status(404).json({ message: 'Produk tidak ditemukan' });
        res.json({ message: 'Produk berhasil diperbarui' });
    });
};

// DELETE /api/products/:id
exports.deleteProduct = (req, res) => {
    Product.delete(req.params.id, (err, ok) => {
        if (err) return res.status(500).json({ error: err.message });
        if (!ok) return res.status(404).json({ message: 'Produk tidak ditemukan' });
        res.json({ message: 'Produk berhasil dihapus' });
    });
};
