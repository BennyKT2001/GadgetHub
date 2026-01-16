const asyncHandler = fn => (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
};

export default asyncHandler;

//! This above code is used to wrap asynchronous route handlers in Express.js to catch errors and pass them to the error-handling middleware. Meaning if any error occurs in the async function, it will be caught and forwarded to the next middleware instead of crashing the server.