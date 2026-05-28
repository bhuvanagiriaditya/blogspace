const express = require('express');
const app = express();

const port = 8000;

// Set EJS
app.set('view engine', 'ejs');
app.set('views', './views');

// Route
app.get('/home', (req, res) => {
    res.render('home');
});

// Server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});