const mongoose = require('mongoose');

const panierSchema = new mongoose.Schema({
  utilisateurId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Utilisateur',
    required: true,
    unique: true
  },
  articles: [{
    produitId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Produit',
      required: true
    },
    quantite: {
      type: Number,
      required: true,
      min: 1,
      default: 1
    },
    prixUnitaire: {
      type: Number,
      required: true
    }
  }],
  total: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Calcul automatique du total
panierSchema.methods.calculerTotal = function() {
  this.total = this.articles.reduce((total, article) => {
    return total + (article.prixUnitaire * article.quantite);
  }, 0);
  return this.total;
};

module.exports = mongoose.model('Panier', panierSchema);