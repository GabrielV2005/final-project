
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

module.exports = router;

