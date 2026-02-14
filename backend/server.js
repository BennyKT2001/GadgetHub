import path from 'path';
import express from 'express';
import dotenv from 'dotenv';
dotenv.config(); //! Load environment variables from .env file.
import connectDB from './config/db.js';
import productRoutes from './routes/productRoutes.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';
import userRoutes from './routes/userRoutes.js';
import orderRoutes from './routes/orderRoutes.js'
import cookieParser from 'cookie-parser'; //! middleware to parse cookies from incoming requests and attach them to req.cookies...
import uploadRoutes from './routes/uploadRoutes.js';



const PORT = process.env.PORT || 8000; //! Use PORT from environment variables or default to 8000.

connectDB();
const app = express(); //! Initializing the express app.

app.use(express.json()); //! Middleware to parse JSON request bodies.
app.use(express.urlencoded({ extended: true })); //! Middleware to parse URL-encoded request bodies.

app.use(cookieParser()); //! Middleware to parse cookies.

//! Basic route to check server status.

app.use('/api/products', productRoutes); //! Using the product routes.
app.use('/api/users', userRoutes); //! Using the user routes.
app.use('/api/orders', orderRoutes);

app.use('/api/upload', uploadRoutes);



app.use('/api/config/paypal', (req, res) => res.send({
    clientId: process.env.PAYPAL_CLIENT_ID
}));

const __dirname = path.resolve(); //! Setting up static folder for uploads.
app.use('/uploads', express.static(path.join(__dirname, '/uploads')));

if (process.env.NODE_ENV === 'production') {
    // app.use(express.static(path.join(__dirname, '/frontend/build')));
    const frontendPath = path.join(__dirname, 'frontend', 'dist');

    app.use(express.static(frontendPath));

    app.get(/.*/, (req, res) => {
        // res.sendFile(path.resolve(__dirname, 'frontend', 'dist', 'index.html'));
        res.sendFile(path.join(frontendPath, 'index.html'));
    });
} else {
    app.get('/', (req, res) => { //! Basic route setting.
        res.send('Server running...');
    });
}


app.use(notFound); //! Middleware for handling 404 errors.
app.use(errorHandler); //! Middleware for handling other errors.


//! Starting the server...
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});