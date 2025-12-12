import React, { useState, useEffect } from 'react';
import './App.css';
import ShortcutList from './components/ShortcutList';
import ShortcutForm from './components/ShortcutForm';

function App() {
  const [shortcuts, setShortcuts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all shortcuts from the backend
  const fetchShortcuts = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/shortcuts');
      
      if (!response.ok) {
        throw new Error('Failed to fetch shortcuts');
      }
      
      const data = await response.json();
      setShortcuts(data);
      setError(null);
    } catch (err) {
      console.error('Error fetching shortcuts:', err);
      setError('Unable to load shortcuts. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  // Add a new shortcut
  const addShortcut = async (shortcutData) => {
    try {
      const response = await fetch('/api/shortcuts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(shortcutData),
      });

      if (!response.ok) {
        // Try to parse error response, but handle case where it might not be JSON
        try {
          const errorData = await response.json();
          throw new Error(errorData.message || 'Failed to add shortcut');
        } catch (jsonError) {
          // If JSON parsing fails, use status text
          throw new Error(response.statusText || 'Failed to add shortcut');
        }
      }

      const newShortcut = await response.json();
      setShortcuts(prev => [newShortcut, ...prev]);
      return { success: true };
    } catch (err) {
      console.error('Error adding shortcut:', err);
      return { success: false, message: err.message };
    }
  };

  // Update an existing shortcut
  const updateShortcut = async (id, shortcutData) => {
    try {
      const response = await fetch(`/api/shortcuts/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(shortcutData),
      });

      if (!response.ok) {
        // Try to parse error response, but handle case where it might not be JSON
        try {
          const errorData = await response.json();
          throw new Error(errorData.message || 'Failed to update shortcut');
        } catch (jsonError) {
          // If JSON parsing fails, use status text
          throw new Error(response.statusText || 'Failed to update shortcut');
        }
      }

      const updatedShortcut = await response.json();
      setShortcuts(prev => 
        prev.map(shortcut => 
          shortcut._id === id ? updatedShortcut : shortcut
        )
      );
      return { success: true };
    } catch (err) {
      console.error('Error updating shortcut:', err);
      return { success: false, message: err.message };
    }
  };

  // Delete a shortcut
  const deleteShortcut = async (id) => {
    try {
      const response = await fetch(`/api/shortcuts/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        // Try to parse error response, but handle case where it might not be JSON
        try {
          const errorData = await response.json();
          throw new Error(errorData.message || 'Failed to delete shortcut');
        } catch (jsonError) {
          // If JSON parsing fails, use status text
          throw new Error(response.statusText || 'Failed to delete shortcut');
        }
      }

      setShortcuts(prev => prev.filter(shortcut => shortcut._id !== id));
      return { success: true };
    } catch (err) {
      console.error('Error deleting shortcut:', err);
      return { success: false, message: err.message };
    }
  };

  // Load shortcuts when component mounts
  useEffect(() => {
    fetchShortcuts();
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <h1>⌨️ Shortcut Key Saver</h1>
        <p>Manage your favorite keyboard shortcuts in one place</p>
      </header>
      
      <main className="app-main">
        <ShortcutForm onSubmit={addShortcut} />
        
        {error && (
          <div className="error-message">
            {error}
          </div>
        )}
        
        {loading ? (
          <div className="loading">Loading shortcuts...</div>
        ) : (
          <ShortcutList 
            shortcuts={shortcuts} 
            onUpdate={updateShortcut}
            onDelete={deleteShortcut}
          />
        )}
      </main>
    </div>
  );
}

export default App;