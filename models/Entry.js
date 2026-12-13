
const mongoose = require('mongoose');

const entrySchema = new mongoose.Schema({
    message: {
        type: String,
        required: true,
        maxlength: 500
    },
    year: {
        type: Number,
        required: true
    }
});

module.exports = mongoose.model('Entry', entrySchema);
