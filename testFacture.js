const FactureService = require('./services/factureService');

async function testerFacture() {
  try {
    const mockCommande = {
      numeroCommande: 'CMD-TEST-001',
      dateCommande: new Date(),
      articles: [
        { nomProduit: 'iPhone 13', quantite: 1, prixUnitaire: 899.99 },
        { nomProduit: 'Protection écran', quantite: 2, prixUnitaire: 19.99 }
      ],
      total: 939.97
    };
    
    const mockUser = { 
      nom: 'Test User', 
      email: 'test@email.com',
      adresse: {
        rue: '123 Rue du Test',
        ville: 'Testville',
        codePostal: '75000'
      }
    };

    console.log('🔄 Génération de la facture...');
    const facturePath = await FactureService.genererFacture(mockCommande, mockUser);
    console.log('✅ Facture générée avec succès:');
    console.log('📁 Fichier:', facturePath);
    
  } catch (error) {
    console.error('❌ Erreur:', error.message);
  }
}

testerFacture();