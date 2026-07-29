import React, { useState } from 'react';
import ItemList from './ItemList';
import './App.css';

function App() {
  const [items, setItems] = useState([
    { id: 1, text: 'Item 1', completed: false },
    { id: 2, text: 'Item 2', completed: false }
  ]);
  const [inputValue, setInputValue] = useState('');

  // নতুন আইটেম যোগ করা
  const handleAddItem = () => {
    if (inputValue.trim() !== '') {
      const newItem = {
        id: Date.now(),
        text: inputValue,
        completed: false
      };
      setItems([...items, newItem]);
      setInputValue('');
    }
  };

  // এন্টার কী চাপলে যোগ হওয়া
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAddItem();
    }
  };

  // একটি নির্দিষ্ট আইটেম মুছে ফেলা
  const handleDeleteItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  // টাস্ক কমপ্লিট / আনকমপ্লিট করা
  const handleToggleComplete = (id) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  // সব আইটেম একবারে মুছে ফেলা
  const handleClearAll = () => {
    setItems([]);
  };

  return (
    <div class="app-container">
      <h2>My Task List</h2>
      
      <div class="input-container">
        <input 
          type="text" 
          value={inputValue} 
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Enter new task..."
        />
        <button class="add-btn" onClick={handleAddItem}>
          Add
        </button>
      </div>

      <ItemList 
        items={items} 
        onDelete={handleDeleteItem}
        onToggle={handleToggleComplete}
      />

      {items.length > 0 && (
        <button class="clear-btn" onClick={handleClearAll}>
          Clear All
        </button>
      )}
    </div>
  );
}

export default App;