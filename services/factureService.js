const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

class FactureService {
  static async genererFacture(commande, utilisateur) {
    return new Promise((resolve, reject) => {
      try {
        const doc = new PDFDocument();
        const fileName = `facture-${commande.numeroCommande}.pdf`;
        const filePath = path.join(__dirname, '../factures', fileName);
        
        // Créer le dossier factures s'il n'existe pas
        const facturesDir = path.join(__dirname, '../factures');
        if (!fs.existsSync(facturesDir)) {
          fs.mkdirSync(facturesDir, { recursive: true });
        }

        // Pipe le PDF dans un fichier
        const stream = fs.createWriteStream(filePath);
        doc.pipe(stream);

        // En-tête de la facture
        doc.fontSize(20).text('FACTURE', 100, 100);
        doc.fontSize(12).text(`Numéro: ${commande.numeroCommande}`, 100, 130);
        doc.text(`Date: ${commande.dateCommande.toLocaleDateString()}`, 100, 150);
        
        // Informations client
        doc.text('CLIENT:', 100, 180);
        doc.text(`${utilisateur.nom}`, 100, 200);
        doc.text(`${utilisateur.email}`, 100, 220);
        
        if (utilisateur.adresse) {
          doc.text(`${utilisateur.adresse.rue}`, 100, 240);
          doc.text(`${utilisateur.adresse.codePostal} ${utilisateur.adresse.ville}`, 100, 260);
        }

        // Détails de la commande
        let y = 300;
        doc.text('DÉTAILS DE LA COMMANDE:', 100, y);
        y += 30;

        commande.articles.forEach((article, index) => {
          doc.text(`${article.nomProduit}`, 100, y);
          doc.text(`Quantité: ${article.quantite}`, 300, y);
          doc.text(`Prix: ${article.prixUnitaire} €`, 400, y);
          y += 20;
        });

        // Total
        y += 20;
        doc.text(`TOTAL: ${commande.total} €`, 400, y);

        // Pied de page
        doc.text('Merci pour votre achat!', 100, 500);
        
        doc.end();

        stream.on('finish', () => {
          resolve(filePath);
        });

        stream.on('error', (error) => {
          reject(error);
        });

      } catch (error) {
        reject(error);
      }
    });
  }
}

module.exports = FactureService;