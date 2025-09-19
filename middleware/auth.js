const jwt = require('jsonwebtoken');
const Utilisateur = require('../models/Utilisateur');

const JWT_SECRET = 'votre_cle_secrete_super_securisee'; // À changer en production

// Vérifier le token JWT
exports.verifierToken = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ erreur: 'Accès refusé. Token manquant.' });
    }

    const decode = jwt.verify(token, JWT_SECRET);
    const utilisateur = await Utilisateur.findById(decode.id).select('-motDePasse');
    
    if (!utilisateur) {
      return res.status(401).json({ erreur: 'Token invalide.' });
    }

    req.utilisateur = utilisateur;
    next();
  } catch (error) {
    res.status(401).json({ erreur: 'Token invalide.' });
  }
};

// Vérifier si l'utilisateur est admin
exports.verifierAdmin = (req, res, next) => {
  if (req.utilisateur.role !== 'admin') {
    return res.status(403).json({ erreur: 'Accès refusé. Admin requis.' });
  }
  next();
};