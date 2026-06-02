// Importation de la bibliothèque React
// Importation des composants de react-router-dom pour la navigation
// BrowserRouter : composant qui englobe l'application pour activer le routage
// Routes : conteneur pour définir toutes les routes
// Route : définit une route individuelle
// Link : composant pour créer des liens de navigation
import { Link, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
// Importation des composants de pages
import ArticleDetail from './ArticleDetail';
import Articles from './Articles';
import Home from './Home';
// Importation du fichier CSS pour le style
import './App.css';

// Composant principal de l'application
function App() {
  return (
    // Router englobe toute l'application pour activer la navigation
    <Router>
      <div>
        {/* Barre de navigation */}
        <nav>
          <ul>
            <li>
              {/* Lien vers la page d'accueil */}
              <Link to="/">Home</Link>
            </li>
            <li>
              {/* Lien vers la page des articles */}
              <Link to="/articles">Articles</Link>
            </li>
          </ul>
        </nav>

        {/* Définition des routes de l'application */}
        <Routes>
          {/* Route pour la page d'accueil */}
          <Route path="/" element={<Home />} />
          {/* Route pour la liste des articles */}
          <Route path="/articles" element={<Articles />} />
          {/* Route pour le détail d'un article avec paramètre dynamique :id */}
          <Route path="/articles/:id" element={<ArticleDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

// Exportation du composant App pour l'utiliser dans d'autres fichiers
export default App;