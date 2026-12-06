

import Footer from "../components/Footer";
import Compteur from "../components/Compteur";
import Pokedex from "../components/Pokedex";




const Home = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2">
            <h1 className = "text-4xl font-bold mb-8 text-center text-white">Bienvenue sur l'application Pokémon</h1>
            <Pokedex></Pokedex>
            <Compteur></Compteur>
            
            
            <Footer></Footer>
        </div>
    );
}

export default Home;