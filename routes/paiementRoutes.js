const express = require('express');
const router = express.Router();
const paiementController = require('../controllers/paiementController');

router.post('/processus', paiementController.processusPaiement);
router.get('/utilisateur/:utilisateurId', paiementController.getCommandesUtilisateur);

module.exports = router;