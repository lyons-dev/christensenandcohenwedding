const express = require('express');
const { getDB } = require('./db');

const router = express.Router();

// Login
router.post('/login', async function(req, res) {
    try {
        const { firstName, lastName, bridegroom } = req.body;

        // Validate login information
        if (typeof firstName !== 'string' ||
            typeof lastName !== 'string' ||
            !['bride', 'groom'].includes(bridegroom)) {

            return res.status(400).send(
                'Invalid login information. <a href="/login.html">Try again</a>'
            );
        }

        const database = getDB();
        const users = database.collection('users');

        // Check whether the guest is on the guest list
        const guest = await users.findOne({
            firstName: firstName.trim().toLowerCase(),
            lastName: lastName.trim().toLowerCase(),
            side: bridegroom
        });

        if (!guest) {
            return res.status(401).send(
                'Guest not found. <a href="/login.html">Try again</a>'
            );
        }

        // Create a new session
        req.session.regenerate(function(error) {
            if (error) {
                return res.status(500).send('Session error');
            }

            req.session.userId = guest._id.toString();
            req.session.firstName = guest.firstName;
            req.session.lastName = guest.lastName;
            req.session.plusOneAllowed = guest.plusOneAllowed;

            req.session.save(function(error) {
                if (error) {
                    return res.status(500).send('Session error');
                }

                res.redirect('/home.html');
            });
        });

    } catch (error) {
        console.error(error);
        res.status(500).send('Server error');
    }
});

// Logout
router.post('/logout', function(req, res) {
    req.session.destroy(function(error) {
        if (error) {
            return res.status(500).send('Logout failed');
        }

        res.clearCookie('connect.sid');
        res.redirect('/login.html');
    });
});

// Retrieve information about the current guest
router.get('/session', function(req, res) {
    if (req.session.userId) {
        res.json({
            loggedIn: true,
            firstName: req.session.firstName,
            lastName: req.session.lastName,
            plusOneAllowed: req.session.plusOneAllowed
        });
    } else {
        res.json({
            loggedIn: false
        });
    }
});

module.exports = router;