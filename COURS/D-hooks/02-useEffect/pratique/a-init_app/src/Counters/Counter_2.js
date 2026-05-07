import React, { useState, useEffect } from 'react';

export default function Counter2() {
  const [clickCount, setClickCount] = useState(0);

  // your code here
  const increment = () => {
    setClickCount((prev) => prev + 1);
  }

  //Effet de bord : on ajoute un event listener au document
  useEffect(() => {
    document.addEventListener("mousedown", increment);
    //cleanup function : on retire l'event listener lorsque le composant est démonté
    return () => {
      document.removeEventListener("mousedown", increment);
    }
  })


  

  return (
      <h1>Document Clicks: {clickCount}</h1>
  );
}

