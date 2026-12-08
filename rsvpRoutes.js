const express = require('express');
const { getDB } = require('./db');

const router = express.Router();

// Retrieve the current guest's RSVP
router.get('/api/rsvp', async function(req, res) {
    try {
        if (!req.session.userId) {
            return res.status(401).json({
                message: 'Please log in first.'
            });
        }

        const database = getDB();
        const rsvps = database.collection('rsvps');

        const rsvp = await rsvps.findOne({
            userId: req.session.userId
        });

        res.json(rsvp);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Could not retrieve RSVP.'
        });
    }
});

// Submit a one-time RSVP
router.post('/api/rsvp', async function(req, res) {
    try {
        if (!req.session.userId) {
            return res.status(401).json({
                message: 'Please log in first.'
            });
        }

        const {
            attending,
            bringingGuest,
            dietaryRestrictions,
            song,
            artist
        } = req.body;

        // Validate attendance and plus-one responses
        if (!['yes', 'no'].includes(attending) ||
            !['yes', 'no'].includes(bringingGuest)) {
            return res.status(400).json({
                message: 'Invalid RSVP information.'
            });
        }

        // Check plus-one permission
        if (attending === 'yes' &&
            bringingGuest === 'yes' &&
            !req.session.plusOneAllowed) {
            return res.status(400).json({
                message: 'You have not been assigned a plus one.'
            });
        }

        const allowedRestrictions = [
            'Vegan',
            'Vegetarian',
            'Gluten-Free',
            'Nut Allergy'
        ];

        if (!Array.isArray(dietaryRestrictions) ||
            !dietaryRestrictions.every(function(item) {
                return allowedRestrictions.includes(item);
            }) ||
            typeof song !== 'string' ||
            typeof artist !== 'string') {
            return res.status(400).json({
                message: 'Invalid RSVP information.'
            });
        }

        const database = getDB();
        const rsvps = database.collection('rsvps');

        const rsvp = {
            userId: req.session.userId,
            firstName: req.session.firstName,
            lastName: req.session.lastName,
            attending: attending,
            bringingGuest: attending === 'yes'
                ? bringingGuest : 'no',
            dietaryRestrictions: attending === 'yes'
                ? dietaryRestrictions : [],
            song: attending === 'yes' ? song.trim() : '',
            artist: attending === 'yes' ? artist.trim() : '',
            updatedAt: new Date()
        };

        // Allow only one RSVP per guest
        try {
            await rsvps.insertOne(rsvp);
        } catch (error) {
            if (error.code === 11000) {
                return res.status(409).json({
                    message: 'You have already submitted your RSVP.'
                });
            }
        
            throw error;
        }

        res.json({
            message: 'Your RSVP has been saved!'
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Could not save RSVP.'
        });
    }
});

module.exports = router;
