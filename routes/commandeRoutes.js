const express = require('express');
const router = express.Router();

// Route temporaire pour tests
router.get('/', (req, res) => {
  res.json({ message: 'API Commandes en développement' });
});

module.exports = router;