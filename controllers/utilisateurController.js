const Utilisateur = require('../models/Utilisateur');

// Créer un utilisateur
exports.creerUtilisateur = async (req, res) => {
  try {
    const utilisateur = new Utilisateur(req.body);
    await utilisateur.save();
    
    // Ne pas renvoyer le mot de passe
    const utilisateurSansMotDePasse = utilisateur.toObject();
    delete utilisateurSansMotDePasse.motDePasse;

    res.status(201).json({
      message: 'Utilisateur créé avec succès',
      utilisateur: utilisateurSansMotDePasse
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ erreur: 'Cet email est déjà utilisé' });
    }
    res.status(400).json({ erreur: error.message });
  }
};

// Récupérer tous les utilisateurs
exports.obtenirTousUtilisateurs = async (req, res) => {
  try {
    const utilisateurs = await Utilisateur.find({ actif: true }).select('-motDePasse');
    res.json({
      count: utilisateurs.length,
      utilisateurs: utilisateurs
    });
  } catch (error) {
    res.status(500).json({ erreur: error.message });
  }
};

// Récupérer un utilisateur par ID
exports.obtenirUtilisateurParId = async (req, res) => {
  try {
    const utilisateur = await Utilisateur.findById(req.params.id).select('-motDePasse');
    
    if (!utilisateur) {
      return res.status(404).json({ erreur: 'Utilisateur non trouvé' });
    }
    
    res.json({ utilisateur: utilisateur });
  } catch (error) {
    res.status(500).json({ erreur: error.message });
  }
};