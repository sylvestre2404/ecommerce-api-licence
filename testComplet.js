require('dotenv').config();
const mongoose = require('mongoose');
const FactureService = require('./services/factureService');
const EmailService = require('./services/emailService');

async function testComplet() {
  try {
    // Connexion à MongoDB
    await mongoose.connect('mongodb://localhost:27017/ecommerce-licence');
    console.log('✅ Connecté à MongoDB');

    // Test facture
    console.log('🔄 Test génération facture...');
    const mockCommande = {
      numeroCommande: 'CMD-TEST-002',
      dateCommande: new Date(),
      articles: [
        { nomProduit: 'Samsung Galaxy S21', quantite: 1, prixUnitaire: 749.99 },
        { nomProduit: 'Coque protection', quantite: 1, prixUnitaire: 29.99 }
      ],
      total: 779.98
    };
    
    const mockUser = { 
      nom: 'Marie Martin', 
      email: 'marie.martin@email.com',
      adresse: {
        rue: '456 Avenue du Commerce',
        ville: 'Lyon',
        codePostal: '69000'
      }
    };

    const facturePath = await FactureService.genererFacture(mockCommande, mockUser);
    console.log('✅ Facture générée:', facturePath);

    // Test email (si configuré)
    if (process.env.EMAIL_USER) {
      console.log('🔄 Test envoi email...');
      const emailService = new EmailService();
      await emailService.envoyerConfirmationCommande(mockUser, mockCommande, facturePath);
      console.log('✅ Email envoyé (vérifiez votre boîte mail)');
    }

    console.log('🎉 Tests complétés avec succès!');
    
  } catch (error) {
    console.error('❌ Erreur:', error.message);
  } finally {
    await mongoose.connection.close();
  }
}

testComplet();