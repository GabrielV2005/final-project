
var express = require('express');
var router = express.Router();

const Entry = require('../models/Entry');

// GET home page
router.get('/', async function(req, res, next) {
    try {
        const entries = await Entry.find();
        console.log("Database:", Entry.db.name);
        console.log("Collection:", Entry.collection.name);
        console.log("Entries found:", entries.length);
        

        res.render('index', {
            title: 'Messages Across the Ocean',
            entries: entries
        });

    } catch (error) {
       console.error(error);
       next(error);
    }
});

// API
router.get('/entries', async function(req, res) {
    try {
        const entries = await Entry.find().sort({ _id: -1 });

        res.status(200).json(entries);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: 'Could not retrieve messages.'
        });
    }
});


//  Anonymous Message
router.post('/entries', async function(req, res) {
    try {
        const { message, year } = req.body;

        if (typeof message !== 'string' || !message.trim()) {
            return res.status(400).json({
                error: 'Please enter a message.'
            });
        }

        if (message.length > 500) {
            return res.status(400).json({
                error: 'Message must be 500 characters or fewer.'
            });
        }

        const selectedYear = Number(year);

        if (!Number.isInteger(selectedYear) || selectedYear < 1 || selectedYear > new Date().getFullYear()) {
            return res.status(400).json({
                error: 'Please enter a valid year.'
            });
        }

        const newEntry = new Entry({
            message: message.trim(),
            year: selectedYear
        });

        const savedEntry = await newEntry.save();

        res.status(201).json(savedEntry);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: 'Could not save your message.'
        });
    }
});
module.exports = router;