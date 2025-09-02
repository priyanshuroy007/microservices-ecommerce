const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    price: { type: Number, required: true, min: [0, "Price must be >= 0"] },
    brand: { type: String, required: true },
    stock: { type: Number, required: true, min: [0, "Stock cannot be negative"] },
    rating: {
        average: { type: Number, default: 0 },
        count: { type: Number, default: 0 }
    },
    category: { type: String, required: true },
    imageUrl: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
