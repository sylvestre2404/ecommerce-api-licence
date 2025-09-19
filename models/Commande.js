const mongoose = require('mongoose');

const commandeSchema = new mongoose.Schema({
  numeroCommande: {
    type: String,
    unique: true,
    required: true
  },
  utilisateurId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Utilisateur',
    required: true
  },
  articles: [{
    produitId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Produit',
      required: true
    },
    nomProduit: String,
    quantite: {
      type: Number,
      required: true,
      min: 1
    },
    prixUnitaire: {
      type: Number,
      required: true
    }
  }],
  total: {
    type: Number,
    required: true,
    min: 0
  },
  statut: {
    type: String,
    enum: ['en_attente', 'payée', 'expédiée', 'livrée', 'annulée'],
    default: 'en_attente'
  },
  adresseLivraison: {
    nom: String,
    rue: String,
    ville: String,
    codePostal: String,
    pays: String,
    telephone: String
  },
  methodePaiement: {
    type: String,
    enum: ['carte', 'mobile_money', 'especes'],
    required: true
  },
  statutPaiement: {
    type: String,
    enum: ['en_attente', 'réussi', 'échoué', 'remboursé'],
    default: 'en_attente'
  },
  dateCommande: {
    type: Date,
    default: Date.now
  },
  datePaiement: Date,
  dateLivraison: Date
}, {
  timestamps: true
});

// Générer un numéro de commande unique avant sauvegarde
commandeSchema.pre('save', async function(next) {
  if (!this.numeroCommande) {
    const count = await mongoose.model('Commande').countDocuments();
    this.numeroCommande = `CMD-${Date.now()}-${count + 1}`;
  }
  next();
});

module.exports = mongoose.model('Commande', commandeSchema);