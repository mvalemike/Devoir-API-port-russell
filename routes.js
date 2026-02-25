const express = require('express');
const router = express.Router();
const Catway = require('./catway'); // Import du modèle Mongoose

// GET : Récupérer la liste de tous les catways
router.get('/', async (req, res) => {
    try {
        const catways = await Catway.find();
        res.status(200).json(catways);
    } catch (err) {
        res.status(500).json({ message: "Erreur lors de la récupération", error: err });
    }
});

// POST : Créer un nouveau catway (Admin seulement)
router.post('/', async (req, res) => {
    const catway = new Catway({
        catwayNumber: req.body.catwayNumber,
        type: req.body.type,
        catwayState: req.body.catwayState
    });
    try {
        const newCatway = await catway.save();
        res.status(201).json(newCatway);
    } catch (err) {
        res.status(400).json({ message: "Erreur de création" });
    }
});

module.exports = router;