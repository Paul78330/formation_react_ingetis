import React, { useState } from 'react'; // Importation de React et du hook useState


export default function ColorPicker() {
  const [color, setColor] = useState('Tomato'); // Initialisation de l'état 'color' avec une chaîne vide

   const divStyle = {backgroundColor: color}; // Style pour le div qui affichera la couleur sélectionnée

   return (
    <div style={divStyle}>
      <p>The color is {color}</p>
      <button onClick={() => setColor("Aquamarine")}>Aquamarine</button>
      <button onClick={() => setColor("BlueViolet")}>BlueViolet</button>
      <button onClick={() => setColor("Chartreuse")}>Chartreuse</button>
      <button onClick={() => setColor("CornflowerBlue")}>CornflowerBlue</button>
    </div>
  );

}