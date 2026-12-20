const express= require('express');
const fs= require('fs');
const path= require('path');

const app= express();

//Home Route
app.get('/', (req, res) => {
    fs.readFile('./pages/home.html', 'utf8', (err, data) => {
        res.send(data);
    });
});

//About Route
app.get('/about', (req, res) => {
    fs.readFile('./pages/about.html', 'utf8', (err, data) => {
        res.send(data);
    });
});

//Contact Route
app.get('/contact', (req, res) => {
    fs.readFile('./pages/contact.html', 'utf8', (err, data) => {
        res.send(data);
    });
});

//Start server
app.listen(8000, () => {
    console.log('Server running at http://localhost:8000');
});