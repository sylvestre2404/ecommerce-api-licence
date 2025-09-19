const express = require('express');
const router = express.Router();
const panierController = require('../controllers/panierController');

router.post('/ajouter', panierController.ajouterAuPanier);
router.get('/:utilisateurId', panierController.voirPanier);
router.delete('/:utilisateurId/:produitId', panierController.supprimerDuPanier);

module.exports = router;