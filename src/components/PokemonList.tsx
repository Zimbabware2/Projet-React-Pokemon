import { useEffect, useState } from "react";
import { type Pokemon } from "../types/pokemon";
import PokeCard from "./PokeCard";
import { Link } from "react-router-dom";

export const PokemonList = () => {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const removePokemon = (id: string) => {
  fetch(`http://localhost:3001/pokemons/${id}`, {
    method: "DELETE",
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error("Erreur lors de la suppression du Pokémon");
      }
      setPokemons((prevPokemons) =>
        prevPokemons.filter((pokemon) => pokemon.id !== id)
      );
    })
    .catch((err: Error) => {
      setError(err.message);
    });
};

  useEffect(() => {
    fetch("http://localhost:3001/pokemons")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Erreur lors du chargement des Pokémons");
        }
        return response.json() as Promise<Pokemon[]>;
      })
      .then((data) => {
        setPokemons(data);
        setLoading(false);
      })
      .catch((err: Error) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p>Chargement...</p>;
  }

  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-center mb-8 text-slate-800">Mon Pokédex</h1>
      <ul>
        {pokemons.map((pokemon) => (
          <li key={pokemon.id}>
            <PokeCard pokemon={pokemon} removePokemon={removePokemon} />
          </li>
        ))}
      </ul>
      <div className="mt-8 flex justify-center">
        <Link
          to="/pokemons/add"
          className="inline-block text-center bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold text-lg px-7 py-3.5 rounded-lg shadow transition"
        >
          Ajouter un Pokemon
        </Link>
      </div>
    </div>
  );
};
