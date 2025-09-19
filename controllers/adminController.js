const Commande = require('../models/Commande');
const Produit = require('../models/Produit');
const Utilisateur = require('../models/Utilisateur');

// Statistiques dashboard
exports.getStatistiques = async (req, res) => {
  try {
    const totalProduits = await Produit.countDocuments();
    const totalUtilisateurs = await Utilisateur.countDocuments();
    const totalCommandes = await Commande.countDocuments();
    
    const chiffreAffaire = await Commande.aggregate([
      { $match: { statutPaiement: 'réussi' } },
      { $group: { _id: null, total: { $sum: '$total' } } }
    ]);

    const commandesRecent = await Commande.find()
      .populate('utilisateurId', 'nom email')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      statistiques: {
        totalProduits,
        totalUtilisateurs,
        totalCommandes,
        chiffreAffaire: chiffreAffaire[0]?.total || 0
      },
      commandesRecent
    });
  } catch (error) {
    res.status(500).json({ erreur: error.message });
  }
};

// Gestion des commandes
exports.getCommandes = async (req, res) => {
  try {
    const { statut, page = 1, limit = 10 } = req.query;
    
    const query = statut ? { statut } : {};
    const commandes = await Commande.find(query)
      .populate('utilisateurId', 'nom email')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Commande.countDocuments(query);

    res.json({
      commandes,
      totalPages: Math.ceil(total / limit),
      pageCourante: page,
      total
    });
  } catch (error) {
    res.status(500).json({ erreur: error.message });
  }
};

exports.updateStatutCommande = async (req, res) => {
  try {
    const { id } = req.params;
    const { statut } = req.body;

    const commande = await Commande.findByIdAndUpdate(
      id,
      { statut },
      { new: true }
    ).populate('utilisateurId', 'nom email');

    if (!commande) {
      return res.status(404).json({ erreur: 'Commande non trouvée' });
    }

    res.json({
      message: 'Statut de commande mis à jour',
      commande
    });
  } catch (error) {
    res.status(500).json({ erreur: error.message });
  }
};

// Gestion des produits
exports.getProduitsAdmin = async (req, res) => {
  try {
    const produits = await Produit.find().sort({ createdAt: -1 });
    res.json({ produits });
  } catch (error) {
    res.status(500).json({ erreur: error.message });
  }
};

exports.updateProduit = async (req, res) => {
  try {
    const { id } = req.params;
    const produit = await Produit.findByIdAndUpdate(id, req.body, { 
      new: true,
      runValidators: true 
    });

    if (!produit) {
      return res.status(404).json({ erreur: 'Produit non trouvé' });
    }

    res.json({
      message: 'Produit mis à jour',
      produit
    });
  } catch (error) {
    res.status(500).json({ erreur: error.message });
  }
};

// Gestion des utilisateurs
exports.getUtilisateurs = async (req, res) => {
  try {
    const utilisateurs = await Utilisateur.find()
      .select('-motDePasse')
      .sort({ dateInscription: -1 });
    
    res.json({ utilisateurs });
  } catch (error) {
    res.status(500).json({ erreur: error.message });
  }
};
