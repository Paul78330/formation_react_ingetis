import React, {useState} from 'react';
import { produce, pantryItems } from './storeItems';
import ItemList from './ItemList';



export default function GroceryCart(){

  const [cart, setCart] = useState([]);
  
  const addItem = (item) => {
    setCart((prev) =>{
      return [...prev, item]
    } )

  }

  const removeItem = (targetIndex) => {
    setCart((prev) => {
      return prev.filter((item, index) => index !== targetIndex)  
    })
  }

  return (
    <div className="input-container">
      <h1>Grocery Cart</h1>
        <ul>
          {cart.map((item, index) => (
            <li key={index} onClick={() => removeItem(index)} key={index}>
              {item}
              </li>
          ))}
        </ul>
        <h2>Produce</h2>
        <ItemList items={produce} onItemClick={addItem} />
        <h2>Pantry Items</h2>
        <ItemList items={pantryItems} onItemClick={addItem} />
    </div>
  )
}