const notFound = (req, res, next) => {
    const error = new Error(`Not Found - ${req.originalUrl}`);
    res.status(404);
    next(error);
};

const errorHandler = (err, req, res, next) => {
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    res.status(statusCode);
    let message = err.message;

    // Handle specific Mongoose errors
    if (err.name === 'CastError' && err.kind === 'ObjectId') {
        message = ' ❌ Resource not found ❌ ';
        res.status(404);
    }

    res.json({
        message,
        stack: process.env.NODE_ENV === 'production' ? '⛔️' : err.stack
    });
};

export { notFound, errorHandler };