import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App'; // Importe le composant App depuis le fichier App.js


ReactDOM.createRoot(
    //Récupère l'élément HTML avec l'id 'app' et crée une racine React à partir de cet élément
    document.getElementById('app')
).render(<App />); // Rend le composant App dans la racine React créée