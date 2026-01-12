import express from 'express';
const PORT = 7009;

const app = express(); //! Initializing the express app.

app.get('/', (req, res) => { //! Basic route setting.
    res.send('Server running...');
});

//! Starting the server...
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});