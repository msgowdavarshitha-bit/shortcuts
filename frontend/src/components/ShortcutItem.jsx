import React, { useState } from 'react';

const ShortcutItem = ({ shortcut, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    shortcut: shortcut.shortcut,
    description: shortcut.description
  });
  const [errors, setErrors] = useState({});
  const [deleting, setDeleting] = useState(false);

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleCancel = () => {
    // Reset form to original values
    setEditData({
      shortcut: shortcut.shortcut,
      description: shortcut.description
    });
    setErrors({});
    setIsEditing(false);
  };

  const handleSave = async () => {
    // Simple validation
    const newErrors = {};
    if (!editData.shortcut.trim()) {
      newErrors.shortcut = 'Shortcut is required';
    }
    if (!editData.description.trim()) {
      newErrors.description = 'Description is required';
    }
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    try {
      const result = await onUpdate(shortcut._id, editData);
      if (result.success) {
        setIsEditing(false);
        setErrors({});
      } else {
        setErrors({ general: result.message });
      }
    } catch (error) {
      setErrors({ general: 'Failed to update shortcut' });
    }
  };

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this shortcut?\n\n"' + shortcut.shortcut + '" - ' + shortcut.description
    );
    
    if (confirmDelete) {
      setDeleting(true);
      try {
        const result = await onDelete(shortcut._id);
        if (!result.success) {
          alert(result.message || 'Failed to delete shortcut');
        }
      } catch (error) {
        alert('Failed to delete shortcut');
      } finally {
        setDeleting(false);
      }
    }
  };

  return (
    <div className="shortcut-card">
      {errors.general && (
        <div className="error-message">
          {errors.general}
        </div>
      )}
      
      {isEditing ? (
        // Edit mode
        <div>
          <div className="form-group">
            <label htmlFor={`edit-shortcut-${shortcut._id}`}>Keyboard Shortcut:</label>
            <input
              type="text"
              id={`edit-shortcut-${shortcut._id}`}
              name="shortcut"
              value={editData.shortcut}
              onChange={handleEditChange}
            />
            {errors.shortcut && (
              <div className="validation-error">
                {errors.shortcut}
              </div>
            )}
          </div>
          
          <div className="form-group">
            <label htmlFor={`edit-description-${shortcut._id}`}>Description:</label>
            <textarea
              id={`edit-description-${shortcut._id}`}
              name="description"
              value={editData.description}
              onChange={handleEditChange}
            />
            {errors.description && (
              <div className="validation-error">
                {errors.description}
              </div>
            )}
          </div>
          
          <div className="form-buttons">
            <button 
              className="btn btn-success" 
              onClick={handleSave}
            >
              💾 Save Changes
            </button>
            <button 
              className="btn btn-secondary" 
              onClick={handleCancel}
            >
              ❌ Cancel
            </button>
          </div>
        </div>
      ) : (
        // View mode
        <div>
          <div className="shortcut-header">
            <div className="shortcut-title">{shortcut.shortcut}</div>
            <div className="shortcut-actions">
              <button 
                className="btn btn-primary" 
                onClick={handleEdit}
              >
                ✏️ Edit
              </button>
              <button 
                className="btn btn-danger" 
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? '🗑️ Deleting...' : '🗑️ Delete'}
              </button>
            </div>
          </div>
          <div className="shortcut-description">
            {shortcut.description}
          </div>
        </div>
      )}
    </div>
  );
};

export default ShortcutItem;