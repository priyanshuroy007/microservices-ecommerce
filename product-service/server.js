const express = require('express');
const connectDB = require('./config/db');
const productRoutes = require('./routes/productRoutes');
const config = require('./utils/config');

const app = express();

app.use(express.json()); 

app.use('/api/products', productRoutes);

app.get('/', (req, res) => {
    res.send('Product Service is running 🚀');
});

connectDB();
app.listen(config.PORT, () => {
    console.log(`✅ Product Service running on port ${config.PORT}`);
});
