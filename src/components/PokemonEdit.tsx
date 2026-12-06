import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import PokemonService from "./services/pokemonServices";
import { type Pokemon } from "../types/pokemon";

export default function PokemonEdit() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState<boolean>(Boolean(id));
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      return;
    }

    PokemonService.getPokemon(id)
      .then((data) => {
        setPokemon(data);
        setLoading(false);
      })
      .catch((err: Error) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!pokemon) return;
    const { name, value } = e.target;

    setPokemon({
      ...pokemon,
      [name]: name === "hp" || name === "cp" ? Number(value) : value,
    });
  };

  const handleUpdate = (updatedPokemon: Pokemon) => {
    if (!id) return;

    PokemonService.updatePokemon(updatedPokemon)
      .then(() => {
        navigate("/pokemons");
      })
      .catch((err: Error) => {
        setError(err.message);
      });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!pokemon) return;
    handleUpdate(pokemon);
  };

  if (loading) {
    return <p>Chargement...</p>;
  }

  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  if (!pokemon) {
    return <p>Aucun Pokémon trouvé.</p>;
  }

  return (
    <div className="min-h-screen bg-slate-100 py-8 px-4 flex justify-center items-start">
      <div className="w-full max-w-md bg-white rounded-xl shadow-md p-6 border border-slate-200">
        <h1 className="text-2xl font-bold text-center text-slate-900 mb-6">
          Éditer le Pokémon
        </h1>

        {pokemon.picture && (
          <div className="flex justify-center mb-6">
            <img
              src={pokemon.picture}
              alt={pokemon.name}
              className="w-40 h-40 object-contain"
            />
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-semibold text-slate-800 mb-1"
            >
              Nom
            </label>
            <input
              id="name"
              type="text"
              name="name"
              value={pokemon.name}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="hp"
              className="block text-sm font-semibold text-slate-800 mb-1"
            >
              Point de vie (HP)
            </label>
            <input
              id="hp"
              type="number"
              name="hp"
              value={pokemon.hp}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="cp"
              className="block text-sm font-semibold text-slate-800 mb-1"
            >
              Dégâts (CP)
            </label>
            <input
              id="cp"
              type="number"
              name="cp"
              value={pokemon.cp}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="picture"
              className="block text-sm font-semibold text-slate-800 mb-1"
            >
              Image (URL)
            </label>
            <input
              id="picture"
              type="text"
              name="picture"
              value={pokemon.picture}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <span className="block text-sm font-semibold text-slate-800 mb-2">
              Types
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[
                { label: "Plante", badge: "bg-emerald-500 text-white" },
                { label: "Feu", badge: "bg-red-500 text-white" },
                { label: "Eau", badge: "bg-blue-500 text-white" },
                { label: "Insecte", badge: "bg-lime-500 text-slate-950" },
                { label: "Normal", badge: "bg-slate-400 text-slate-950" },
                { label: "Electrik", badge: "bg-amber-400 text-slate-950" },
                { label: "Poison", badge: "bg-purple-600 text-white" },
                { label: "Vol", badge: "bg-sky-400 text-slate-950" },
                { label: "Fée", badge: "bg-pink-400 text-slate-950" },
              ].map((typeItem) => {
                const checked = pokemon.types.includes(typeItem.label);
                return (
                  <label
                    key={typeItem.label}
                    className="flex items-center gap-2 cursor-pointer text-sm"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => {
                        const updatedTypes = checked
                          ? pokemon.types.filter((t) => t !== typeItem.label)
                          : [...pokemon.types, typeItem.label];
                        setPokemon({ ...pokemon, types: updatedTypes });
                      }}
                      className="h-4 w-4 rounded border-slate-300"
                    />
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${typeItem.badge}`}
                    >
                      {typeItem.label}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-4 rounded-lg transition cursor-pointer"
          >
            Enregistrer
          </button>
        </form>
      </div>
    </div>
  );
}