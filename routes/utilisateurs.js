const express = require('express');
const router = express.Router();
const utilisateurController = require('../controllers/utilisateurController');

// Routes pour les utilisateurs
router.post('/', utilisateurController.creerUtilisateur);
router.get('/', utilisateurController.obtenirTousUtilisateurs);
router.get('/:id', utilisateurController.obtenirUtilisateurParId);

module.exports = router;