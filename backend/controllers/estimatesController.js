const db = require('../config/database');
const { nanoid } = require('nanoid');

// Get all estimates
exports.getEstimates = (req, res) => {
  const estimates = db.get('estimates').value();
  res.json(estimates);
};

// Get a single estimate
exports.getEstimate = (req, res) => {
  const estimate = db.get('estimates').find({ id: req.params.id }).value();
  if (!estimate) {
    return res.status(404).send('Estimate not found.');
  }
  res.json(estimate);
};

// Create a new estimate
exports.createEstimate = (req, res) => {
  const newEstimate = { id: nanoid(), ...req.body };
  db.get('estimates').push(newEstimate).write();
  res.status(201).json(newEstimate);
};

// Update an estimate
exports.updateEstimate = (req, res) => {
  const updatedEstimate = db.get('estimates').find({ id: req.params.id }).assign(req.body).write();
  if (!updatedEstimate) {
    return res.status(404).send('Estimate not found.');
  }
  res.json(updatedEstimate);
};

// Delete an estimate
exports.deleteEstimate = (req, res) => {
  const estimate = db.get('estimates').remove({ id: req.params.id }).write();
  if (estimate.length === 0) {
    return res.status(404).send('Estimate not found.');
  }
  res.status(204).send();
};
