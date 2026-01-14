import express from 'express';
import products from './data/products.js';
import dotenv from 'dotenv';
dotenv.config(); //! Load environment variables from .env file.
import connectDB from './config/db.js';


const PORT = process.env.PORT || 8001; //! Use PORT from environment variables or default to 8000.

connectDB();
const app = express(); //! Initializing the express app.

app.get('/', (req, res) => { //! Basic route setting.
    res.send('Server running...');
});

app.get('/api/products', (req, res) => { //! API route to get products data.
    res.json(products);
});

app.get('/api/products/:id', (req, res) => {
    const product = products.find((p) => p._id === req.params.id); //! API route to get a single product by ID.
    if (product) {
        res.json(product);
    }
    else {
        res.send({ message: '404 Product Not Found...' });
    }
});


//! Starting the server...
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});