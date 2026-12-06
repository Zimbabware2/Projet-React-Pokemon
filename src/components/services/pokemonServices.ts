import type { Pokemon } from "../../types/pokemon";
const API_URL = "http://localhost:3001/pokemons";

export default class PokemonService {
  static getPokemons(): Promise<Pokemon[]> {
    return fetch(API_URL).then((response) => {
      if (!response.ok) {
        throw new Error("Erreur lors de la récupération des Pokémons");
      }
      return response.json();
    })
    .catch((error) => this.handleError(error));
  }

  static getPokemon(id: string | number): Promise<Pokemon | null> {
    return fetch(`${API_URL}/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Pokémon introuvable");
        }
        return response.json();
      })
      .then((data) => (this.isEmpty(data) ? null : data))
      .catch((error)=> this.handleError(error));
  }

  static updatePokemon(pokemon: Pokemon): Promise<Pokemon> {
    return fetch(`${API_URL}/${pokemon.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(pokemon),
    }).then((response) => {
      if (!response.ok) {
        throw new Error("Erreur lors de la mise à jour du Pokémon");
      }
      return response.json();
    })
    .catch((error)=>this.handleError(error));
  }

  static deletePokemon(pokemon: Pokemon | string): Promise<Record<string, never>> {
    const id = typeof pokemon === "string" ? pokemon : pokemon.id;

    return fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    }).then((response) => {
      if (!response.ok) {
        throw new Error("Erreur lors de la suppression du Pokémon");
      }
      return response.json();
    })
    .catch((error)=> this.handleError(error));
  }

  static addPokemon(pokemon: Omit<Pokemon, "id"> | Pokemon): Promise<Pokemon> {
    return fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(pokemon),
    }).then((response) => {
      if (!response.ok) {
        throw new Error("Erreur lors de l'ajout du Pokémon");
      }
      return response.json();
    })
    .catch((error)=> this.handleError(error));
  }

  static searchPokemons(term: string): Promise<Pokemon[]> {
    const query = encodeURIComponent(term.trim());

    return fetch(`${API_URL}?name_like=${query}`).then((response) => {
      if (!response.ok) {
        throw new Error("Erreur lors de la recherche des Pokémons");
      }
      return response.json();
    })
    .catch((error)=> this.handleError(error));
  }

  static isEmpty(data: object): boolean {
    return Object.keys(data).length === 0;
  }
  static handleError(error: unknown): never {
    console.error('Une erreur est survenue :', error);
    throw error;
  }
}