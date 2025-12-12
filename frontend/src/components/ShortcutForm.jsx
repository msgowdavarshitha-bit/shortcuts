import React, { useState } from 'react';

const ShortcutForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    shortcut: '',
    description: ''
  });
  
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.shortcut.trim()) {
      newErrors.shortcut = 'Shortcut is required';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      return;
    }
    
    setSubmitting(true);
    
    try {
      const result = await onSubmit(formData);
      
      if (result.success) {
        // Reset form on successful submission
        setFormData({
          shortcut: '',
          description: ''
        });
        setErrors({});
      } else {
        // Show error message from backend
        setErrors({ general: result.message });
      }
    } catch (error) {
      setErrors({ general: 'An unexpected error occurred' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="form-container">
      <h2>Add New Shortcut</h2>
      <form onSubmit={handleSubmit}>
        {errors.general && (
          <div className="error-message">
            {errors.general}
          </div>
        )}
        
        <div className="form-group">
          <label htmlFor="shortcut">Keyboard Shortcut:</label>
          <input
            type="text"
            id="shortcut"
            name="shortcut"
            value={formData.shortcut}
            onChange={handleChange}
            placeholder="e.g., Ctrl + C, Alt + Tab"
            autoFocus
          />
          {errors.shortcut && (
            <div className="validation-error">
              {errors.shortcut}
            </div>
          )}
        </div>
        
        <div className="form-group">
          <label htmlFor="description">Description:</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe what this shortcut does..."
          />
          {errors.description && (
            <div className="validation-error">
              {errors.description}
            </div>
          )}
        </div>
        
        <div className="form-buttons">
          <button 
            type="submit" 
            className="btn btn-primary"
            disabled={submitting}
          >
            {submitting ? 'Adding Shortcut...' : '➕ Add Shortcut'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ShortcutForm;