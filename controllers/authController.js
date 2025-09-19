const Utilisateur = require('../models/Utilisateur');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = 'votre_cle_secrete_super_securisee';

// Inscription
exports.inscription = async (req, res) => {
  try {
    const { nom, email, motDePasse } = req.body;

    // Vérifier si l'utilisateur existe déjà
    const utilisateurExiste = await Utilisateur.findOne({ email });
    if (utilisateurExiste) {
      return res.status(400).json({ erreur: 'Cet email est déjà utilisé' });
    }

    // Hasher le mot de passe
    const sel = await bcrypt.genSalt(10);
    const motDePasseHash = await bcrypt.hash(motDePasse, sel);

    // Créer l'utilisateur
    const utilisateur = new Utilisateur({
      nom,
      email,
      motDePasse: motDePasseHash
    });

    await utilisateur.save();

    // Générer le token
    const token = jwt.sign(
      { id: utilisateur._id, email: utilisateur.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Ne pas renvoyer le mot de passe
    const utilisateurSansMotDePasse = utilisateur.toObject();
    delete utilisateurSansMotDePasse.motDePasse;

    res.status(201).json({
      message: 'Utilisateur créé avec succès',
      token: token,
      utilisateur: utilisateurSansMotDePasse
    });
  } catch (error) {
    res.status(400).json({ erreur: error.message });
  }
};

// Connexion
exports.connexion = async (req, res) => {
  try {
    const { email, motDePasse } = req.body;

    // Vérifier si l'utilisateur existe
    const utilisateur = await Utilisateur.findOne({ email });
    if (!utilisateur) {
      return res.status(400).json({ erreur: 'Email ou mot de passe incorrect' });
    }

    // Vérifier le mot de passe
    const motDePasseValide = await bcrypt.compare(motDePasse, utilisateur.motDePasse);
    if (!motDePasseValide) {
      return res.status(400).json({ erreur: 'Email ou mot de passe incorrect' });
    }

    // Générer le token
    const token = jwt.sign(
      { id: utilisateur._id, email: utilisateur.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Ne pas renvoyer le mot de passe
    const utilisateurSansMotDePasse = utilisateur.toObject();
    delete utilisateurSansMotDePasse.motDePasse;

    res.json({
      message: 'Connexion réussie',
      token: token,
      utilisateur: utilisateurSansMotDePasse
    });
  } catch (error) {
    res.status(500).json({ erreur: error.message });
  }
};

// Profil utilisateur
exports.profil = async (req, res) => {
  try {
    const utilisateur = await Utilisateur.findById(req.utilisateur.id).select('-motDePasse');
    res.json({ utilisateur });
  } catch (error) {
    res.status(500).json({ erreur: error.message });
  }
};