const nodemailer = require('nodemailer');

class EmailService {
  constructor() {
    // CORRECTION : createTransport au lieu de createTransporter
    this.transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });
  }

  async envoyerConfirmationCommande(utilisateur, commande, fichierFacture = null) {
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: utilisateur.email,
      subject: `Confirmation de commande - ${commande.numeroCommande}`,
      html: `
        <h2>Merci pour votre achat ${utilisateur.nom} !</h2>
        <p>Votre commande <strong>${commande.numeroCommande}</strong> a été confirmée.</p>
        <p>Total: <strong>${commande.total} €</strong></p>
        <p>Méthode de paiement: ${commande.methodePaiement}</p>
        <br>
        <p>Cordialement,<br>L'équipe E-Commerce</p>
      `
    };

    if (fichierFacture) {
      mailOptions.