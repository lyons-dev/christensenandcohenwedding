const express = require('express');
const { getDB } = require('./db');

const router = express.Router();

// Retrieve registry items
router.get('/api/registry', async function(req, res) {
    try {
        if (!req.session.userId) {
            return res.status(401).json({
                message: 'Please log in first.'
            });
        }

        const database = getDB();
        const registry = database.collection('registry');

        const items = await registry.find(
            {},
            {
                projection: {
                    _id: 0,
                    itemId: 1,
                    name: 1,
                    reserved: 1,
                    unlimited: 1
                }
            }
        ).toArray();

        res.json(items);

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Could not retrieve registry.'
        });
    }
});

// Reserve registry items
router.post('/api/registry', async function(req, res) {
    try {
        if (!req.session.userId) {
            return res.status(401).json({
                message: 'Please log in first.'
            });
        }

        const { items } = req.body;

        if (!Array.isArray(items) ||
            items.length === 0 ||
            !items.every(function(item) {
                return typeof item === 'string';
            })) {
            return res.status(400).json({
                message: 'Please select a registry item.'
            });
        }

        const database = getDB();
        const registry = database.collection('registry');

        const selectedItems = [];
        const unavailableItems = [];

        for (const itemId of new Set(items)) {
            const item = await registry.findOne({
                itemId: itemId
            });

            if (!item) {
                unavailableItems.push(itemId);
                continue;
            }

            // Unlimited items, such as money
            if (item.unlimited) {
                await registry.updateOne(
                    { itemId: itemId },
                    {
                        $addToSet: {
                            selectedBy: req.session.userId
                        }
                    }
                );

                selectedItems.push(item.name);
                continue;
            }

            // Reserve an item only if it is still available
            const result = await registry.updateOne(
                {
                    itemId: itemId,
                    reserved: false,
                    unlimited: false
                },
                {
                    $set: {
                        reserved: true,
                        reservedBy: req.session.userId,
                        reservedAt: new Date()
                    }
                }
            );

            if (result.modifiedCount === 1) {
                selectedItems.push(item.name);
            } else {
                unavailableItems.push(item.name);
            }
        }

        res.json({
            selected: selectedItems,
            unavailable: unavailableItems
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: 'Could not save registry selections.'
        });
    }
});

module.exports = router;