import { type Pokemon } from "../types/pokemon";
import BoutonAction from "./BoutonAction";
import { Link } from "react-router-dom";

type PokeCardProps = {
  pokemon: Pokemon;
  removePokemon: (id: string) => void;
};

const PokeCard = ({ pokemon, removePokemon }: PokeCardProps) => {
  return (
    <div>
      <div className="bg-amber-500 p-4 flex justify-between items-center text-slate-900 font-bold">
        <span className="text-lg uppercase tracking-wider">{pokemon.name}</span>
        <span className="bg-white/80 px-3 py-1 rounded-full text-xs shadow-sm">
          HP {pokemon.hp} / CP {pokemon.cp}
        </span>
      </div>

      <div className="flex justify-center items-center py-6 bg-slate-900/40">
        <img
          src={pokemon.picture}
          alt={pokemon.name}
          className="w-28 h-28 object-contain drop-shadow-md"
        />
      </div>

      <div className="p-4 flex flex-col gap-3">
        <div className="flex justify-between items-center text-xs text-slate-300">
          <span className="text-black">Types :</span>
          <span className="font-semibold text-slate-900">
            {Array.isArray(pokemon.types) ? pokemon.types.join(", ") : ""}
          </span>
        </div>

        <Link
          to={`/pokemons/${pokemon.id}/edit`}
          className="text-center bg-amber-500 hover:bg-amber-600 text-slate-950 font-semibold text-sm py-2 px-3 rounded"
        >
          Modifier
        </Link>
        <BoutonAction
          libelle="supprimer du pokedex"
          onClick={() => removePokemon(pokemon.id)}
        />
      </div>
    </div>
  );
};

export default PokeCard;