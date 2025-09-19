const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const auth = require('../middleware/auth');

// Routes admin (protégées)
router.get('/statistiques', auth.verifierToken, auth.verifierAdmin, adminController.getStatistiques);
router.get('/commandes', auth.verifierToken, auth.verifierAdmin, adminController.getCommandes);
router.put('/commandes/:id', auth.verifierToken, auth.verifierAdmin, adminController.updateStatutCommande);
router.get('/produits', auth.verifierToken, auth.verifierAdmin, adminController.getProduitsAdmin);
router.put('/produits/:id', auth.verifierToken, auth.verifierAdmin, adminController.updateProduit);
router.get('/utilisateurs', auth.verifierToken, auth.verifierAdmin, adminController.getUtilisateurs);

module.exports = router;