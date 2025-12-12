const express = require('express');
const router = express.Router();
const Shortcut = require('../models/Shortcut');

// GET /api/shortcuts - Get all shortcuts
router.get('/', async (req, res) => {
  try {
    const shortcuts = await Shortcut.find().sort({ createdAt: -1 });
    res.status(200).json(shortcuts);
  } catch (error) {
    console.error('Error fetching shortcuts:', error);
    res.status(500).json({ message: 'Error fetching shortcuts' });
  }
});

// GET /api/shortcuts/:id - Get a single shortcut by ID
router.get('/:id', async (req, res) => {
  try {
    const shortcut = await Shortcut.findById(req.params.id);
    
    if (!shortcut) {
      return res.status(404).json({ message: 'Shortcut not found' });
    }
    
    res.status(200).json(shortcut);
  } catch (error) {
    console.error('Error fetching shortcut:', error);
    
    if (error.kind === 'ObjectId') {
      return res.status(400).json({ message: 'Invalid shortcut ID format' });
    }
    
    res.status(500).json({ message: 'Error fetching shortcut' });
  }
});

// POST /api/shortcuts - Create a new shortcut
router.post('/', async (req, res) => {
  try {
    const { shortcut, description } = req.body;
    
    // Validate required fields
    if (!shortcut || !description) {
      return res.status(400).json({ 
        message: 'Both shortcut and description are required' 
      });
    }
    
    // Create new shortcut
    const newShortcut = new Shortcut({
      shortcut: shortcut.trim(),
      description: description.trim()
    });
    
    const savedShortcut = await newShortcut.save();
    res.status(201).json(savedShortcut);
  } catch (error) {
    console.error('Error creating shortcut:', error);
    
    // Handle Mongoose validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ 
        message: 'Validation error', 
        errors: messages 
      });
    }
    
    res.status(500).json({ message: 'Error creating shortcut' });
  }
});

// PUT /api/shortcuts/:id - Update an existing shortcut
router.put('/:id', async (req, res) => {
  try {
    const { shortcut, description } = req.body;
    
    // Validate required fields
    if (!shortcut || !description) {
      return res.status(400).json({ 
        message: 'Both shortcut and description are required' 
      });
    }
    
    const updatedShortcut = await Shortcut.findByIdAndUpdate(
      req.params.id,
      {
        shortcut: shortcut.trim(),
        description: description.trim()
      },
      { new: true, runValidators: true } // Return updated document and run validation
    );
    
    if (!updatedShortcut) {
      return res.status(404).json({ message: 'Shortcut not found' });
    }
    
    res.status(200).json(updatedShortcut);
  } catch (error) {
    console.error('Error updating shortcut:', error);
    
    // Handle invalid ObjectId
    if (error.kind === 'ObjectId') {
      return res.status(400).json({ message: 'Invalid shortcut ID format' });
    }
    
    // Handle Mongoose validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ 
        message: 'Validation error', 
        errors: messages 
      });
    }
    
    res.status(500).json({ message: 'Error updating shortcut' });
  }
});

// DELETE /api/shortcuts/:id - Delete a shortcut
router.delete('/:id', async (req, res) => {
  try {
    const deletedShortcut = await Shortcut.findByIdAndDelete(req.params.id);
    
    if (!deletedShortcut) {
      return res.status(404).json({ message: 'Shortcut not found' });
    }
    
    res.status(200).json({ message: 'Shortcut deleted successfully' });
  } catch (error) {
    console.error('Error deleting shortcut:', error);
    
    // Handle invalid ObjectId
    if (error.kind === 'ObjectId') {
      return res.status(400).json({ message: 'Invalid shortcut ID format' });
    }
    
    res.status(500).json({ message: 'Error deleting shortcut' });
  }
});

module.exports = router;