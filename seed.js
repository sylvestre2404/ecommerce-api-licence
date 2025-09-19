const mongoose = require('mongoose');
const Produit = require('./models/Produit');
const Utilisateur = require('./models/Utilisateur');
const bcrypt = require('bcryptjs');

// Données de test
const produits = [
  {
    nom: "iPhone 13",
    description: "Smartphone Apple avec écran Super Retina XDR",
    prix: 899.99,
    categorie: "électronique",
    stock: 50,
    image: "https://via.placeholder.com/300x300?text=iPhone+13"
  },
  {
    nom: "Samsung Galaxy S21",
    description: "Smartphone Android avec appareil photo professionnel",
    prix: 749.99,
    categorie: "électronique", 
    stock: 30,
    image: "https://via.placeholder.com/300x300?text=Galaxy+S21"
  },
  {
    nom: "T-shirt Cotton",
    description: "T-shirt 100% coton, confortable et durable",
    prix: 24.99,
    categorie: "vêtements",
    stock: 100,
    image: "https://via.placeholder.com/300x300?text=T-shirt+Cotton"
  },
  {
    nom: "Livre JavaScript Moderne",
    description: "Guide complet pour maîtriser JavaScript ES6+",
    prix: 39.99,
    categorie: "livres",
    stock: 25,
    image: "https://via.placeholder.com/300x300?text=JS+Livre"
  }
];

const peuplerBDD = async () => {
  try {
    // Connexion à MongoDB
    await mongoose.connect('mongodb://localhost:27017/ecommerce-licence');
    console.log('✅ Connecté à MongoDB');

    // Nettoyer les collections existantes
    await Produit.deleteMany({});
    await Utilisateur.deleteMany({});
    console.log('✅ Anciennes données nettoyées');

    // Ajouter les produits
    await Produit.insertMany(produits);
    console.log('✅ Produits ajoutés avec succès');

    // Créer un admin de test
    const sel = await bcrypt.genSalt(10);
    const motDePasseHash = await bcrypt.hash('admin123', sel);
    
    const admin = new Utilisateur({
      nom: "Administrateur",
      email: "admin@ecommerce.com",
      motDePasse: motDePasseHash,
      role: "admin"
    });
    
    await admin.save();
    console.log('✅ Administrateur créé (email: admin@ecommerce.com, mdp: admin123)');

    console.log('🎉 Peuplement de la base de données terminé !');
    process.exit(0);

  } catch (error) {
    console.error('❌ Erreur:', error);
    process.exit(1);
  }
};

peuplerBDD();