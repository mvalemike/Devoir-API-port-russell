const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use(express.static('public')); // Pour servir vos pages HTML

// Connexion MongoDB (Remplacez par votre lien Atlas ou local)
mongoose.connect('mongodb://localhost:27017/port_russell')
    .then(() => console.log("Connecté à MongoDB"))
    .catch(err => console.log("Erreur de connexion", err));

// Import des routes
const catwayRoutes = require('./catways');
app.use('/api/catways', catwayRoutes);

// Démarrage du serveur
const PORT = 3000;
app.listen(PORT, () => console.log(`Serveur lancé sur http://localhost:${PORT}`));

const { MongoClient, ServerApiVersion } = require('mongodb');
const uri = "mongodb+srv://mickael:<db_password>@essai.arq6fic.mongodb.net/?appName=essai";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    await client.close();
  }
}
run().catch(console.dir);
