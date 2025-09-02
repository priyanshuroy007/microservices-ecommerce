
const validateProduct = (req, res, next) => {
    const { name, description, price, brand, stock, category, imageUrl } = req.body;

    if (!name || !description || !price || !brand || !stock || !category || !imageUrl) {
        return res.status(400).json({ message: "All fields are required" });
    }

    if (price <= 0) {
        return res.status(400).json({ message: "Price must be greater than 0" });
    }

    if (stock < 0) {
        return res.status(400).json({ message: "Stock cannot be negative" });
    }

    next();
};

module.exports = validateProduct;
