export interface Pokemon {
  id: string;
  name: string;
  hp: number;
  cp: number;
  picture: string;
  types: string[];
  created?: string;
}