import React from 'react';

function ItemList({ items, onDelete, onToggle }) {
  if (items.length === 0) {
    return <p style={{ textAlign: 'center', color: '#999' }}>No items added yet!</p>;
  }

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          <div class="item-content">
            <input 
              type="checkbox" 
              checked={item.completed}
              onChange={() => onToggle(item.id)}
            />
            <span class={item.completed ? 'completed' : ''}>
              {item.text}
            </span>
          </div>
          <button class="delete-btn" onClick={() => onDelete(item.id)}>
            ✕
          </button>
        </li>
      ))}
    </ul>
  );
}

export default ItemList;