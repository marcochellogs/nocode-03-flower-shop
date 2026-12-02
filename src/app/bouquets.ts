// Made-up bouquets for Fiori Rosa, a made-up flower shop.
export type Bouquet = { id: string; name: string; flowers: string; priceEuros: number };

export const BOUQUETS: Bouquet[] = [
  { id: "rosa-semplice", name: "Rosa semplice", flowers: "Twelve pink roses", priceEuros: 28 },
  { id: "giardino", name: "Giardino", flowers: "Peonies, sweet peas, green leaves", priceEuros: 34 },
  { id: "primavera", name: "Primavera", flowers: "Tulips and ranunculus", priceEuros: 24 },
  { id: "sole", name: "Sole", flowers: "Sunflowers and yellow roses", priceEuros: 22 },
  { id: "bianco", name: "Bianco", flowers: "White lisianthus and eucalyptus", priceEuros: 30 },
  { id: "campo", name: "Campo", flowers: "Wild daisies and cornflowers", priceEuros: 18 },
  { id: "notte", name: "Notte", flowers: "Dark dahlias and burgundy roses", priceEuros: 36 },
  { id: "lavanda", name: "Lavanda", flowers: "Lavender and soft grey leaves", priceEuros: 20 },
  { id: "festa", name: "Festa", flowers: "Mixed bright flowers, a big bunch", priceEuros: 40 },
  { id: "piccolo", name: "Piccolo", flowers: "Five freesias in paper", priceEuros: 12 },
  { id: "nozze", name: "Nozze", flowers: "White roses and gypsophila", priceEuros: 55 },
  { id: "autunno", name: "Autunno", flowers: "Chrysanthemums and rust-coloured leaves", priceEuros: 26 },
];
