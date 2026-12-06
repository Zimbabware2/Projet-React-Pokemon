import { useState } from "react";
import { type Pokemon } from "../types/pokemon";
import BadgePokemon from "./BadgePokemon";

// Tableau initial de données avec les 4 Pokémon du TP
const POKEMONS_INITIAUX: Pokemon[] = [
  {
    id: 1,
    nom: "Pikachu",
    type: "Électrique ⚡",
    niveau: 25,
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png",
    estEvolue: false,
    estCapture: false,
  },
  {
    id: 2,
    nom: "Dracaufeu",
    type: "Feu 🔥",
    niveau: 36,
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/6.png",
    estEvolue: true,
    estCapture: false,
  },
  {
    id: 3,
    nom: "Carapuce",
    type: "Eau 💧",
    niveau: 12,
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/7.png",
    estEvolue: false,
    estCapture: true,
  },
  {
    id: 4,
    nom: "Bulbizarre",
    type: "Plante 🌿",
    niveau: 15,
    image: "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png",
    estEvolue: false,
    estCapture: false,
  },
];

export default function Pokedex() {
  const [pokemons, setPokemons] = useState<Pokemon[]>(POKEMONS_INITIAUX);

  const basculerCapture = (id: number) => {
    const nouvelleListe = pokemons.map((pokemon) => {
      if (pokemon.id === id) {
        return { ...pokemon, estCapture: !pokemon.estCapture };
      }
      return pokemon;
    });
    setPokemons(nouvelleListe);
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-4 sm:p-8">
      <h2 className="text-3xl font-bold text-center mb-8 text-slate-800">
        Mon Pokédex
      </h2>

      {/* Grille */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {pokemons.map((pokemon) => (
          <div
            key={pokemon.id}
            className="rounded-2xl overflow-hidden shadow-xl bg-slate-800 text-white border border-slate-700 flex flex-col justify-between"
          >
            {/* En-tête */}
            <div className="bg-amber-500 p-4 flex justify-between items-center text-slate-900 font-bold">
              <span className="text-lg uppercase tracking-wider">
                {pokemon.nom}
              </span>
              <span className="bg-white/80 px-3 py-1 rounded-full text-xs shadow-sm">
                Niv. {pokemon.niveau}
              </span>
            </div>

            {/* Illu */}
            <div className="flex justify-center items-center py-6 bg-slate-900/40">
              <img
                src={pokemon.image}
                alt={pokemon.nom}
                className="w-28 h-28 object-contain drop-shadow-md"
              />
            </div>

            {/* Info */}
            <div className="p-4 flex flex-col gap-3">
              <div className="flex justify-between items-center text-xs text-slate-300">
                <span>Type :</span>
                <span className="font-semibold text-white">{pokemon.type}</span>
              </div>

              {/*Évolué */}
              {pokemon.estEvolue && (
                <div className="bg-purple-900/60 border border-purple-500 text-purple-200 text-xs py-1 px-2 rounded text-center">
                  ✨ Pokémon Évolué
                </div>
              )}

              {/* Statut */}
              <div
                className={`text-xs py-1 px-2 rounded text-center border ${
                  pokemon.estCapture
                    ? "bg-emerald-950/60 border-emerald-500 text-emerald-300"
                    : "bg-slate-700/60 border-slate-600 text-slate-400"
                }`}
              >
                {pokemon.estCapture ? "✔ Capturé" : "✖ Non capturé"}
              </div>

              <BadgePokemon nom={pokemon.nom} niveau={pokemon.niveau}/>

              {/* Bouton */}
              <button
                onClick={() => basculerCapture(pokemon.id)}
                className={`w-full py-2 rounded-lg font-medium text-sm transition cursor-pointer ${
                  pokemon.estCapture
                    ? "bg-red-600 hover:bg-red-700 text-white"
                    : "bg-indigo-600 hover:bg-indigo-500 text-white"
                }`}
              >
                {pokemon.estCapture ? "Relâcher" : "Capturer"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}