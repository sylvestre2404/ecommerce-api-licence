require('dotenv').config();
const mongoose = require('mongoose');
const FactureService = require('./services/factureService');

async function testFactureSeule() {
  try {
    // Connexion à MongoDB
    await mongoose.connect('mongodb://localhost:27017/ecommerce-licence');
    console.log('✅ Connecté à MongoDB');

    // Test facture
    console.log('🔄 Test génération facture...');
    const mockCommande = {
      numeroCommande: 'CMD-TEST-003',
      dateCommande: new Date(),
      articles: [
        { nomProduit: 'Livre JavaScript Moderne', quantite: 2, prixUnitaire: 39.99 },
        { nomProduit: 'Cahier de notes', quantite: 3, prixUnitaire: 9.99 }
      ],
      total: (2 * 39.99 + 3 * 9.99).toFixed(2)
    };
    
    const mockUser = { 
      nom: 'Test Utilisateur', 
      email: 'test@email.com',
      adresse: {
        rue: '789 Rue des Tests',
        ville: 'Test City',
        codePostal: '13000'
      }
    };

    const facturePath = await FactureService.genererFacture(mockCommande, mockUser);
    console.log('✅ Facture générée:', facturePath);
    console.log('📁 Dossier factures:');
    
    // Lister les factures générées
    const fs = require('fs');
    const factures = fs.readdirSync('./factures');
    factures.forEach(fichier => {
      const stats = fs.statSync(`./factures/${fichier}`);
      console.log(`   📄 ${fichier} - ${stats.size} octets`);
    });

    console.log('🎉 Test de facturation réussi!');
    
  } catch (error) {
    console.error('❌ Erreur:', error.message);
  } finally {
    await mongoose.connection.close();
  }
}

testFactureSeule();