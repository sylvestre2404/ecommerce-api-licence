module.exports = {
  // Configuration MongoDB Atlas (cloud)
  mongoURI: process.env.MONGODB_URI || 'mongodb+srv://username:password@cluster.mongodb.net/ecommerce-licence',
  
  // Configuration JWT
  jwtSecret: process.env.JWT_SECRET || 'votre_cle_secrete_production',
  
  // Configuration email
  email: {
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  },
  
  // Configuration Stripe (paiement)
  stripe: {
    secretKey: process.env.STRIPE_SECRET_KEY,
    webhookSecret: process.env.STRIPE_WEBHOOK_SECRET
  },
  
  // URL frontend
  frontendURL: process.env.FRONTEND_URL || 'http://localhost:3001'
};