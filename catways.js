const express = require('express');
const router = express.Router();
const Catway = require('./catway');
const Reservation = require('./reservation');

// Récupérer tous les catways
router.get('/', async (req, res) => {
    const catways = await Catway.find();
    res.json(catways);
});

// Récupérer un catway + ses réservations
router.get('/:id', async (req, res) => {
    try {
        const catway = await Catway.findById(req.params.id);
        const reservations = await Reservation.find({ idCatway: req.params.id });
        res.json({ catway, reservations });
    } catch (err) {
        res.status(404).send("Non trouvé");
    }
});

// Créer une réservation
router.post('/:id/reservations', async (req, res) => {
    const newRes = new Reservation({
        idCatway: req.params.id,
        ...req.body
    });
    await newRes.save();
    res.status(201).json(newRes);
});

module.exports = router;