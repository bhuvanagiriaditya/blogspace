const express = require('express');
const app = express();
const path= require("path");
const port = 8000;

// Set EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Route
app.get('/home', (req, res) => {
    res.render('home');
});

// Server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});