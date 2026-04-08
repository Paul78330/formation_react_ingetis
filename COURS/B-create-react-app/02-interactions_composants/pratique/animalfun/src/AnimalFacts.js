//Importation des dépendances et des données
import { animals } from './animals'; //le destructuring est utilisé pour extraire les données des animaux


//Titre initial
const title = '';

//Image de fond
const background = <img className="background" alt="ocean" src="/images/ocean.jpg" />;

//Fonction pour afficher les faits aléatoires d'un animal cliqué
function displayFact(e){
    //Récupération de l'animal à partir de l'attribut alt de l'image cliquée
    const animal = e.target.alt;

    //Vérification que l'animal existe dans les données
    if (animals[animal]) {//Est-ce que animal est présent dans les données (animals) ?
        //Sélection d'un fait aléatoire parmi les faits de l'animal
        const index = Math.floor(Math.random() * animals[animal].facts.length); //Génère un nombre aléatoire entre 0 et le nombre de faits de l'animal, puis arrondit à l'entier inférieur
        const funFact = animals[animal].facts[index]; //Récupère le fait aléatoire à partir de l'index généré

        //Afficher le fait dasn l'élément avec l'ID 'fact'
        const p = document.getElementById('fact'); //Récupère l'élément HTML avec l'ID 'fact'
        p.innerHTML = "here's a fun fact : " +  funFact; //Affiche le fait dans l'élément 'fact'. InnerHTML est utilisé pour insérer le texte dans l'élément HTML
    } 
}

    //Création des images pour chaque animal à partir des données
    const images = [];
    for(const animal in animals){ //Parcourt les clés de l'objet animals
        const image = (
            <img 
                onClick={displayFact} //Ajout d'un gestionnaire d'événements pour afficher les faits lors du clic sur l'image
                key={animal} //Clé unique pour chaque image, basée sur le nom de l'animal
                className = 'animal' //Classe CSS pour le style de l'image
                alt={animal} //Attribut alt pour identifier l'animal lors du clic
                src={animals[animal].image} //Source de l'image, récupérée à partir des données des animaux
                aria-label={animal} //pour le label
                role='button'
            />
        );
        images.push(image); //Ajoute l'image créée à la liste des images
    }

//Composant principal qui affiche le titre, les images et le fait
function AnimalFacts() {
    return (
        <div>
            <h1>
                { title === '' ? "Click an animal for a fun fact!" : title } {/*Affiche le titre ou un message par défaut si le titre est vide*/}
            </h1>
            {background} {/*Affiche l'image de fond*/}
            <p id='fact' className='fact'></p> {/*Élément pour afficher le fait aléatoire, avec un ID pour le ciblage et une classe pour le style*/}
            <div className='animals'>
                {images} {/*Affiche les images des animaux*/}
            </div>
        </div>        
        ) ;
}

export default AnimalFacts; //Exportation du composant pour l'utiliser dans d'autres parties de l'application     