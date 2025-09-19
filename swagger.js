const swaggerJSDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API E-Commerce - Projet Licence',
      version: '1.0.0',
      description: 'Documentation complète de l\'API E-Commerce avec gestion des produits, utilisateurs, commandes et paiements',
      contact: {
        name: 'Votre Nom',
        email: 'votre.email@education.fr'
      }
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Serveur de développement'
      },
      {
        url: 'https://votre-api.herokuapp.com',
        description: 'Serveur de production'
      }
    ],
    components: {
      securitySchemes: {
        BearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT'
        }
      }
    }
  },
  apis: ['./routes/*.js', './controllers/*.js'], // fichiers à analyser
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = (app) => {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  console.log('📚 Documentation API disponible sur http://localhost:3000/api-docs');
};