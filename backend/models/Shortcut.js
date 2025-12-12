const mongoose = require('mongoose');

// Define the Shortcut schema
const shortcutSchema = new mongoose.Schema({
  shortcut: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true,
    trim: true
  }
}, {
  timestamps: true // Adds createdAt and updatedAt fields
});

// Create and export the Shortcut model
const Shortcut = mongoose.model('Shortcut', shortcutSchema);

module.exports = Shortcut;