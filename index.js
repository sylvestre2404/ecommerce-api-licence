const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
const port = 3000;

// Ajoutez en tout premier :
require('dotenv').config();

// Ajoutez après les autres imports :
const swaggerSetup = require('./swagger');

// Middleware
app.use(cors());
app.use(express.json());

// Connexion à la base de données
mongoose.connect('mongodb://localhost:27017/ecommerce-licence')
  .then(() => console.log('✅ Connecté à MongoDB avec succès !'))
  .catch((err) => console.error('❌ Erreur de connexion MongoDB:', err.message));

// Import des routes
try {
  const utilisateursRoutes = require('./routes/utilisateurs');
  app.use('/api/utilisateurs', utilisateursRoutes);
  console.log('✅ Routes utilisateurs chargées');
} catch (error) {
  console.log('⚠️  Routes utilisateurs non chargées (fichier manquant)');
}

try {
  const produitRoutes = require('./routes/produitRoutes');
  app.use('/api/produits', produitRoutes);
  console.log('✅ Routes produits chargées');
} catch (error) {
  console.log('⚠️  Routes produits non chargées (fichier manquant)');
}

try {
  const commandeRoutes = require('./routes/commandeRoutes');
  app.use('/api/commandes', commandeRoutes);
  console.log('✅ Routes commandes chargées');
} catch (error) {
  console.log('⚠️  Routes commandes non chargées (fichier manquant)');
}

// Ajout des routes panier
try {
  const panierRoutes = require('./routes/panierRoutes');
  app.use('/api/panier', panierRoutes);
  console.log('✅ Routes panier chargées');
} catch (error) {
  console.log('⚠️  Routes panier non chargées (fichier manquant)');
}

// Ajout des routes paiement
try {
  const paiementRoutes = require('./routes/paiementRoutes');
  app.use('/api/paiement', paiementRoutes);
  console.log('✅ Routes paiement chargées');
} catch (error) {
  console.log('⚠️  Routes paiement non chargées (fichier manquant)');
}

// Ajout des routes admin
try {
  const adminRoutes = require('./routes/adminRoutes');
  app.use('/api/admin', adminRoutes);
  console.log('✅ Routes admin chargées');
} catch (error) {
  console.log('⚠️  Routes admin non chargées (fichier manquant)');
}

// Routes d'authentification DIRECTES (solution temporaire)
app.post('/api/auth/inscription', (req, res) => {
  res.json({ 
    message: '✅ Inscription fonctionne!',
    data: req.body 
  });
});

app.post('/api/auth/connexion', (req, res) => {
  res.json({ 
    message: '✅ Connexion fonctionne!',
    data: req.body 
  });
});

app.get('/api/auth/profil', (req, res) => {
  res.json({ 
    message: '✅ Profil fonctionne! (JWT à implémenter)' 
  });
});

// Ajoutez APRÈS la configuration des routes :
swaggerSetup(app);

// Middleware d'erreur
try {
  const errorMiddleware = require('./middleware/errorMiddleware');
  app.use(errorMiddleware);
  console.log('✅ Middleware d\'erreur chargé');
} catch (error) {
  console.log('⚠️  Middleware d\'erreur non chargé (fichier manquant)');
  app.use((err, req, res, next) => {
    console.error('Erreur:', err);
    res.status(500).json({ erreur: 'Erreur interne du serveur' });
  });
}

// Route de base
app.get('/', (req, res) => {
  res.json({ 
    message: '🚀 API E-Commerce en marche !',
    status: 'OK',
    routes_disponibles: [
      '/api/auth/inscription',
      '/api/auth/connexion', 
      '/api/auth/profil',
      '/api/utilisateurs',
      '/api/produits',
      '/api/commandes',
      '/api/panier',
      '/api/paiement',
      '/api/admin',
      '/api-docs' // Ajout de la route Swagger
    ]
  });
});

// Route 404
app.use((req, res) => {
  res.status(404).json({ 
    erreur: 'Route non trouvée',
    astuce: 'Utilisez /api/auth/inscription pour tester ou /api-docs pour la documentation' 
  });
});

// Démarrage du serveur
app.listen(port, () => {
  console.log(`🖥️  Serveur démarré sur http://localhost:${port}`);
  console.log(`📋 Testez avec: curl -X POST http://localhost:3000/api/auth/inscription -H "Content-Type: application/json" -d "{\\"nom\\":\\"Test\\",\\"email\\":\\"test@email.com\\",\\"motDePasse\\":\\"123456\\"}"`);
  console.log(`📚 Documentation Swagger disponible sur: http://localhost:${port}/api-docs`);
});