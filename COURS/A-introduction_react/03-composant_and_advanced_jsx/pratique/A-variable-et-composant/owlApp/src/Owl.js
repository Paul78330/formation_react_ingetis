import React from 'react';


const owl = {
    title : "Hibou Grand Duc",
    src : "/image/img-owl.jpg"

}

//Definir un composant fonctionnel qui affiche une image d'un hibou avec son titre
function Owl(){
    return (
        <div>
            <h1>{owl.title}</h1>    
            <img src={owl.src} alt={owl.title} />

        </div>
    )
}

export default Owl;