const Commande = require('../models/Commande');
const Produit = require('../models/Produit');

// Créer une commande
exports.creerCommande = async (req, res) => {
  try {
    const commande = new Commande(req.body);
    
    // Vérifier le stock pour chaque produit
    for (const item of commande.produits) {
      const produit = await Produit.findById(item.produitId);
      if (!produit) {
        return res.status(404).json({ erreur: `Produit ${item.produitId} non trouvé` });
      }
      if (produit.stock < item.quantite) {
        return res.status(400).json({ 
          erreur: `Stock insuffisant pour le produit: ${produit.nom}` 
        });
      }
    }

    await commande.save();
    
    // Mettre à jour les stocks
    for (const item of commande.produits) {
      await Produit.findByIdAndUpdate(
        item.produitId,
        { $inc: { stock: -item.quantite } }
      );
    }

    res.status(201).json({
      message: 'Commande créée avec succès',
      commande: commande
    });
  } catch (error) {
    res.status(400).json({ erreur: error.message });
  }
};

// Récupérer toutes les commandes
exports.obtenirTousCommandes = async (req, res) => {
  try {
    const commandes = await Commande.find()
      .populate('utilisateurId', 'nom email')
      .populate('produits.produitId', 'nom prix');
    
    res.json({
      count: commandes.length,
      commandes: commandes
    });
  } catch (error) {
    res.status(500).json({ erreur: error.message });
  }
};

// Récupérer les commandes d'un utilisateur
exports.obtenirCommandesUtilisateur = async (req, res) => {
  try {
    const commandes = await Commande.find({ utilisateurId: req.params.utilisateurId })
      .populate('produits.produitId', 'nom image');
    
    res.json({ commandes: commandes });
  } catch (error) {
    res.status(500).json({ erreur: error.message });
  }
};

// Mettre à jour le statut d'une commande
exports.mettreAJourStatut = async (req, res) => {
  try {
    const commande = await Commande.findByIdAndUpdate(
      req.params.id,
      { statut: req.body.statut },
      { new: true }
    );
    
    if (!commande) {
      return res.status(404).json({ erreur: 'Commande non trouvée' });
    }
    
    res.json({
      message: 'Statut de la commande mis à jour',
      commande: commande
    });
  } catch (error) {
    res.status(400).json({ erreur: error.message });
  }
};
