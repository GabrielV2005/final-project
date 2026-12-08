
var express = require('express');
var router = express.Router();

const Entry = require('../models/Entry');

// GET home page
router.get('/', async function(req, res, next) {
    try {
        const entries = await Entry.find();

        res.render('index', {
            title: 'Messages Across the Ocean',
            entries: entries
        });

    } catch (error) {
        next(error);
    }
});

module.exports = router;

