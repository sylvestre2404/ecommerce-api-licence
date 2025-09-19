const Commande = require('../models/Commande');
const Panier = require('../models/Panier');
const Produit = require('../models/Produit');
const Utilisateur = require('../models/Utilisateur');

// Ajoutez en haut :
const FactureService = require('../services/factureService');
const EmailService = require('../services/emailService');

// Simuler un paiement
exports.processusPaiement = async (req, res) => {
  try {
    const { utilisateurId, methodePaiement, adresseLivraison } = req.body;

    // Récupérer le panier
    const panier = await Panier.findOne({ utilisateurId })
      .populate('articles.produitId');
    
    if (!panier || panier.articles.length === 0) {
      return res.status(400).json({ erreur: 'Panier vide' });
    }

    // Récupérer les informations utilisateur
    const utilisateur = await Utilisateur.findById(utilisateurId);
    if (!utilisateur) {
      return res.status(404).json({ erreur: 'Utilisateur non trouvé' });
    }

    // Vérifier les stocks
    for (const article of panier.articles) {
      const produit = await Produit.findById(article.produitId._id);
      if (produit.stock < article.quantite) {
        return res.status(400).json({ 
          erreur: `Stock insuffisant pour: ${produit.nom}` 
        });
      }
    }

    // Créer la commande
    const articlesCommande = panier.articles.map(article => ({
      produitId: article.produitId._id,
      nomProduit: article.produitId.nom,
      quantite: article.quantite,
      prixUnitaire: article.prixUnitaire
    }));

    const commande = new Commande({
      utilisateurId,
      articles: articlesCommande,
      total: panier.total,
      methodePaiement,
      adresseLivraison,
      statutPaiement: 'en_attente'
    });

    // Simuler le paiement (dans la réalité, intégrer Stripe, PayPal, etc.)
    const paiementReussi = simulerPaiement(methodePaiement);

    if (paiementReussi) {
      // Paiement réussi
      commande.statutPaiement = 'réussi';
      commande.statut = 'payée';
      commande.datePaiement = new Date();

      // Mettre à jour les stocks
      for (const article of panier.articles) {
        await Produit.findByIdAndUpdate(
          article.produitId._id,
          { $inc: { stock: -article.quantite } }
        );
      }

      // Vider le panier
      await Panier.findOneAndDelete({ utilisateurId });

      await commande.save();

      // Modifiez la partie paiement réussi :
      // Générer facture PDF
      try {
        const facturePath = await FactureService.genererFacture(commande, utilisateur);
        
        // Envoyer email de confirmation avec facture
        const emailService = new EmailService();
        await emailService.envoyerConfirmationCommande(utilisateur, commande, facturePath);
        
      } catch (error) {
        console.error('Erreur génération facture/email:', error);
        // Ne pas échouer la commande à cause d'une erreur de facture/email
      }

      res.json({
        message: 'Paiement réussi et commande créée',
        commande: commande,
        numeroCommande: commande.numeroCommande
      });

    } else {
      // Paiement échoué
      commande.statutPaiement = 'échoué';
      await commande.save();

      res.status(400).json({
        erreur: 'Paiement échoué',
        numeroCommande: commande.numeroCommande
      });
    }

  } catch (error) {
    res.status(500).json({ erreur: error.message });
  }
};

// Simulateur de paiement (à remplacer par un vrai service)
function simulerPaiement(methode) {
  // Simuler 80% de succès pour les tests
  return Math.random() > 0.2;
}

// Récupérer les commandes d'un utilisateur
exports.getCommandesUtilisateur = async (req, res) => {
  try {
    const commandes = await Commande.find({ 
      utilisateurId: req.params.utilisateurId 
    }).sort({ dateCommande: -1 });

    res.json({ commandes });
  } catch (error) {
    res.status(500).json({ erreur: error.message });
  }
};