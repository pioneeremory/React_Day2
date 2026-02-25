import React, { useState } from 'react';

function ShoppingList() {
    const [inputValue, setInputValue] = useState("")
    const [items, setItems] = useState([])

    const handleAddItem = (e) => {
        e.preventDefault();

        if (inputValue.trim() !== ""){
        setItems([...items, inputValue])
        setInputValue("")
    }
    };

const handleRemoveItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
    };

  return (
    <>
      <h1>Food That I Need Before Camp Trip</h1>
      <form onSubmit={handleAddItem}>
        <input placeholder="Enter Item: "
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}/>
        <button className="AddItemButton" type="submit">Add Item</button>
    
      </form>

        {items.length === 0 ? (
            <p>No items to display</p>
        ) : (
          <ul className="dynamic-list">
            {items.map((item, index) => (
            <li key={index}
            className="list-item"
            data-tooltip="Click to remove this item"
            onClick={() => handleRemoveItem(index)}
            >
            {item}
            </li>
        ))}
       </ul>
        )}
    </>
    );
}
export default ShoppingList;