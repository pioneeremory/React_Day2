import React, { useState } from 'react';
import './App.css'
import ShoppingList from "./components/ShoppingList";

function App(){
  const seeShoppingList = useState(false)
  return (
    <>
     {seeShoppingList && <ShoppingList />}
    </>
  )
}

export default App;