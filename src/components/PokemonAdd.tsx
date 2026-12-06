import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import PokemonService from "./services/pokemonServices";
import { type Pokemon } from "../types/pokemon";

const AVAILABLE_TYPES = [
  "Plante",
  "Feu",
  "Eau",
  "Insecte",
  "Normal",
  "Electrik",
  "Poison",
  "Vol",
  "Fée",
];

export default function PokemonAdd() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [hp, setHp] = useState<number>(20);
  const [cp, setCp] = useState<number>(5);
  const [picture, setPicture] = useState(
    "https://assets.pokemon.com/assets/cms2/img/pokedex/detail/025.png"
  );
  const [types, setTypes] = useState<string[]>(["Normal"]);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleToggleType = (typeLabel: string) => {
    setTypes((prev) =>
      prev.includes(typeLabel)
        ? prev.filter((t) => t !== typeLabel)
        : [...prev, typeLabel]
    );
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Le nom du Pokémon est obligatoire.");
      return;
    }

    setSubmitting(true);
    setError(null);

    const newPokemon: Omit<Pokemon, "id"> = {
      name: name.trim(),
      hp: Number(hp),
      cp: Number(cp),
      picture: picture.trim(),
      types,
      created: new Date().toLocaleDateString("fr-FR"),
    };

    PokemonService.addPokemon(newPokemon)
      .then(() => {
        navigate("/pokemons");
      })
      .catch((err: Error) => {
        setError(err.message);
        setSubmitting(false);
      });
  };

  return (
    <div className="min-h-screen bg-slate-100 py-8 px-4 flex justify-center items-start">
      <div className="w-full max-w-md bg-white rounded-xl shadow-md p-6 border border-slate-200">
        <h1 className="text-2xl font-bold text-center text-slate-900 mb-6">
          Ajouter un Pokémon
        </h1>

        {error && <p className="text-red-600 text-sm mb-4">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="add-name"
              className="block text-sm font-semibold text-slate-800 mb-1"
            >
              Nom
            </label>
            <input
              id="add-name"
              type="text"
              value={name}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setName(e.target.value)
              }
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900"
              required
            />
          </div>

          <div>
            <label
              htmlFor="add-hp"
              className="block text-sm font-semibold text-slate-800 mb-1"
            >
              HP
            </label>
            <input
              id="add-hp"
              type="number"
              value={hp}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setHp(Number(e.target.value))
              }
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900"
            />
          </div>

          <div>
            <label
              htmlFor="add-cp"
              className="block text-sm font-semibold text-slate-800 mb-1"
            >
              CP
            </label>
            <input
              id="add-cp"
              type="number"
              value={cp}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setCp(Number(e.target.value))
              }
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900"
            />
          </div>

          <div>
            <label
              htmlFor="add-picture"
              className="block text-sm font-semibold text-slate-800 mb-1"
            >
              Image (URL)
            </label>
            <input
              id="add-picture"
              type="text"
              value={picture}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                setPicture(e.target.value)
              }
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-slate-900"
            />
          </div>

          <div>
            <span className="block text-sm font-semibold text-slate-800 mb-2">
              Types
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {AVAILABLE_TYPES.map((typeLabel) => (
                <label
                  key={typeLabel}
                  className="flex items-center gap-2 text-sm cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={types.includes(typeLabel)}
                    onChange={() => handleToggleType(typeLabel)}
                    className="h-4 w-4 rounded border-slate-300"
                  />
                  <span className="text-slate-900">{typeLabel}</span>
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full mt-4 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-semibold py-2.5 px-4 rounded-lg transition cursor-pointer"
          >
            {submitting ? "Ajout en cours..." : "Ajouter"}
          </button>
        </form>
      </div>
    </div>
  );
}