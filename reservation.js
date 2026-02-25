const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema({
    idCatway: { type: mongoose.Schema.Types.ObjectId, ref: 'Catway' },
    clientName: String,
    boatName: String,
    checkIn: Date,
    checkOut: Date
});

module.exports = mongoose.model('Reservation', reservationSchema);