
import { Routes, Route} from 'react-router-dom';
import {Layout} from './components/Layout' ;
import About from './pages/About';
import NotFound from './pages/NotFound';
import {PokemonList} from './components/PokemonList';
import Home from './pages/Home';
import PokemonEdit from "./components/PokemonEdit";
import PokemonAdd from './components/PokemonAdd';
import Login from './pages/Login';
import PrivateRoute from './components/PrivateRoute';

import './App.css';

 import Accueil from './pages/Accueil'
import LoginForm from './components/Form';

export default function App() {
 

  return (
    
    <div>
      
      <Routes>
  {/* Page d'accueil par défaut : connexion */}
  <Route path="/" element={<Layout />}>
    <Route index element={<Login />} />
    <Route path="login" element={<Login />} />
    <Route path="register" element={<LoginForm />} />

    {/* Routes protégées après connexion */}
    <Route
      path="accueil"
      element={
        <PrivateRoute>
          <Accueil />
        </PrivateRoute>
      }
    />
    <Route
      path="about"
      element={
        <PrivateRoute>
          <About />
        </PrivateRoute>
      }
    />
    <Route
      path="pokemons"
      element={
        <PrivateRoute>
          <PokemonList />
        </PrivateRoute>
      }
    />
    <Route
      path="pokemons/add"
      element={
        <PrivateRoute>
          <PokemonAdd />
        </PrivateRoute>
      }
    />
    <Route
      path="pokemons/:id/edit"
      element={
        <PrivateRoute>
          <PokemonEdit />
        </PrivateRoute>
      }
    />
    <Route
      path="capture"
      element={
        <PrivateRoute>
          <Home />
        </PrivateRoute>
      }
    />
    <Route path="*" element={<NotFound />} />
  </Route>
</Routes>
      
    </div>
    
    
  )
};


