const { connectDB } = require('./db');
const express = require('express');
const path = require('path');
const session = require('express-session');
const crypto = require('crypto');
const userRoutes = require('./userRoutes');
const rsvpRoutes = require('./rsvpRoutes');
const registryRoutes = require('./registryRoutes');

const app = express();
const PORT = 8080;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session management
app.use(session({
    secret: process.env.SESSION_SECRET ||
        crypto.randomBytes(32).toString('hex'),
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 1000 * 60 * 60,
        httpOnly: true,
        sameSite: 'lax'
    }
}));

// User routes
app.use(userRoutes);
app.use(rsvpRoutes);
app.use(registryRoutes);

// Default page
app.get('/', function(req, res) {
    if (req.session.userId) {
        return res.redirect('/home.html');
    }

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

        // Require login for all pages except login.html
        if (page !== 'login.html' && !req.session.userId) {
            return res.redirect('/login.html');
        }

        res.sendFile(path.join(__dirname, page));
    });
});

// Serve frontend assets
const assets = [
    // Stylesheet
    'weddingStyle.css',

    // Wedding photos
    'selfie.jpg',
    'stonebridge.png',
    'tallengaged.jpg',
    'branch.jpg',
    'armyball.jpg',
    'faceengaged.jpg',
    'christmas.jpg',

    // Registry images
    'bakingdish.jpg',
    'blanket.jpg',
    'blender.jpg',
    'camera.jpg',
    'china.jpg',
    'coffeemachine.webp',
    'crockpot.jpg',
    'cuttingboard.jpg',
    'diningtable.jpg',
    'cups.jpg',
    'pans.jpg',
    'lamp.jpg',
    'silverware.jpg',
    'steamer.jpg',
    'money.jpg',

    // Client-side JavaScript
    'rsvp.js',
    'registry.js'
];

assets.forEach(function(file) {
    app.get('/' + file, function(req, res) {
        res.sendFile(path.join(__dirname, file));
    });
});

// Start server
async function startServer() {
    try {
        await connectDB();

        app.listen(PORT, function() {
            console.log('Server running at http://localhost:' + PORT);
        });

    } catch (error) {
        console.error('Failed to start server:', error);
    }
}

startServer();