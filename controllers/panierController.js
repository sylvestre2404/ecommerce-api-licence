const Panier = require('../models/Panier');
const Produit = require('../models/Produit');

// Ajouter un article au panier
exports.ajouterAuPanier = async (req, res) => {
  try {
    const { utilisateurId, produitId, quantite } = req.body;

    // Vérifier le produit
    const produit = await Produit.findById(produitId);
    if (!produit || !produit.actif) {
      return res.status(404).json({ erreur: 'Produit non trouvé' });
    }

    if (produit.stock < quantite) {
      return res.status(400).json({ erreur: 'Stock insuffisant' });
    }

    // Trouver ou créer le panier
    let panier = await Panier.findOne({ utilisateurId });
    
    if (!panier) {
      panier = new Panier({ utilisateurId, articles: [] });
    }

    // Vérifier si le produit est déjà dans le panier
    const articleExistant = panier.articles.find(
      article => article.produitId.toString() === produitId
    );

    if (articleExistant) {
      articleExistant.quantite += quantite;
    } else {
      panier.articles.push({
        produitId,
        quantite,
        prixUnitaire: produit.prix
      });
    }

    // Calculer le total et sauvegarder
    panier.calculerTotal();
    await panier.save();

    res.json({
      message: 'Article ajouté au panier',
      panier: panier
    });

  } catch (error) {
    res.status(500).json({ erreur: error.message });
  }
};

// Voir le panier
exports.voirPanier = async (req, res) => {
  try {
    const { utilisateurId } = req.params;

    const panier = await Panier.findOne({ utilisateurId })
      .populate('articles.produitId', 'nom image prix stock');

    if (!panier) {
      return res.json({ articles: [], total: 0 });
    }

    res.json(panier);
  } catch (error) {
    res.status(500).json({ erreur: error.message });
  }
};

// Supprimer un article du panier
exports.supprimerDuPanier = async (req, res) => {
  try {
    const { utilisateurId, produitId } = req.params;

    const panier = await Panier.findOne({ utilisateurId });
    if (!panier) {
      return res.status(404).json({ erreur: 'Panier non trouvé' });
    }

    panier.articles = panier.articles.filter(
      article => article.produitId.toString() !== produitId
    );

    panier.calculerTotal();
    await panier.save();

    res.json({ message: 'Article supprimé du panier', panier });
  } catch (error) {
    res.status(500).json({ erreur: error.message });
  }
};