import React from 'react';
import ShortcutItem from './ShortcutItem';

const ShortcutList = ({ shortcuts, onUpdate, onDelete }) => {
  return (
    <div className="shortcuts-list">
      <h2>Your Saved Shortcuts</h2>
      {shortcuts.length === 0 ? (
        <div className="empty-state">
          <h3>No Shortcuts Yet</h3>
          <p>Add your first keyboard shortcut using the form above to get started!</p>
        </div>
      ) : (
        shortcuts.map(shortcut => (
          <ShortcutItem
            key={shortcut._id}
            shortcut={shortcut}
            onUpdate={onUpdate}
            onDelete={onDelete}
          />
        ))
      )}
    </div>
  );
};

export default ShortcutList;