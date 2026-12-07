const { connectDB } = require('./db');
const express = require('express');
const path = require('path');

const app = express();
const PORT = 8080;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Default page
app.get('/', function(req, res) {
    res.sendFile(path.join(__dirname, 'login.html'));
});

// Serve HTML pages
const pages = [
    'login.html',
    'home.html',
    'rsvp.html',
    'registry.html',
    'faqs.html'
];

pages.forEach(function(page) {
    app.get('/' + page, function(req, res) {
        res.sendFile(path.join(__dirname, page));
    });
});

// Serve frontend assets
const assets = [
    'weddingStyle.css',
    'selfie.jpg',
    'stonebridge.png',
    'tallengaged.jpg',
    'branch.jpg',
    'armyball.jpg',
    'faceengaged.jpg',
    'christmas.jpg'
];

assets.forEach(function(file) {
    app.get('/' + file, function(req, res) {
        res.sendFile(path.join(__dirname, file));
    });
});

app.post('/login', function(req, res) {
    console.log(req.body);
    res.redirect('/home.html');
});

async function startServer() {
    try {
        await connectDB();

        app.listen(PORT, function() {
            console.log('Server running at http://localhost:' + PORT);
        });

    } catch (error) {
        console.error('Failed to connect to MongoDB:', error);
    }
}

startServer();