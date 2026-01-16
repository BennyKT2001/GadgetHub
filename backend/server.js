import express from 'express';
import dotenv from 'dotenv';
dotenv.config(); //! Load environment variables from .env file.
import connectDB from './config/db.js';
import productRoutes from './routes/productRoutes.js';


const PORT = process.env.PORT || 8001; //! Use PORT from environment variables or default to 8000.

connectDB();
const app = express(); //! Initializing the express app.

app.get('/', (req, res) => { //! Basic route setting.
    res.send('Server running...');
});

app.use('/api/products', productRoutes); //! Using the product routes.


//! Starting the server...
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});