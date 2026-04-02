const express = require('express');
const router = express.Router();
const estimatesController = require('../controllers/estimatesController');

// Estimate routes
router.get('/estimates', estimatesController.getEstimates);
router.get('/estimates/:id', estimatesController.getEstimate);
router.post('/estimates', estimatesController.createEstimate);
router.put('/estimates/:id', estimatesController.updateEstimate);
router.delete('/estimates/:id', estimatesController.deleteEstimate);

module.exports = router;
