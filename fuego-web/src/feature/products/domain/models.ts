export interface IProteinOption {
  id: string;
  name: string;
  extraPrice: number;
}

export interface IToppingOption {
  id: string;
  name: string;
  extraPrice: number;
}

export enum CategoryOptions {
  All = "All",
  Tacos = "Tacos",
  Nachos = "Nachos",
  Tostadas = "Tostadas",
  Enchiladas = "Enchiladas",
  Burritos = "Burritos",
  Quesadillas = "Quesadillas",
}

export interface ISalsaOption {
  id: string;
  name: string;
  spiceLevel: "mild" | "medium" | "hot" | "extra-hot";
  extraPrice: number;
}

export interface IProduct {
  id: string;
  slug: string;
  name: string;
  description: string;
  basePrice: number;
  imageUrl: string;
  category: string;
  available: boolean;
  proteins: IProteinOption[];
  toppings: IToppingOption[];
  salsas: ISalsaOption[];
}
