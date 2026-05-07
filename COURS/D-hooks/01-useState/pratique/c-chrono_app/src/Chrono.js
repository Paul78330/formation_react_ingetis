import { useState } from "react";


function Chrono() {

    //Etape 1 : initialiser l'état du chrono à 0
    const [count, setCount] = useState(0);

    //Etape 2 : créer une fonction pour incrémenter le chrono
    const increment = () => {
        setCount(prevCount => prevCount + 1);
    }

    //Etape 3 : Créer la fonction start pour démarrer le chrono
    const start = () => {
        setCount(prevCount => prevCount + 1);
        setCount(prevCount => prevCount + 1);
        setCount(prevCount => prevCount + 1);
        setCount(prevCount => prevCount + 1);
        setCount(prevCount => prevCount + 1);
    }

    //Etape 4 : Créer la fonction reset pour réinitialiser le chrono
    const reset = () => {
        setCount(0);
    }
    
    //Etape 5 : Afficher le chrono et les boutons pour incrémenter, démarrer et réinitialiser
    return (
        <div>
            <h1>Chrono : {count}</h1>
            <button onClick={increment}>Incrémenter</button>
            <button onClick={start}>Démarrer</button>
            <button onClick={reset}>Réinitialiser</button>
        </div>
    );
}

export default Chrono;