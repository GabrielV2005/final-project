const mongoose = require('mongoose');

const entrySchema = new mongoose.Schema({
    message: String,
    fromCity: String,
    mood: String,
    year: Number
});

module.exports = mongoose.model('Entry', entrySchema);