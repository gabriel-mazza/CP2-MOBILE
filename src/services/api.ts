const QUOTE_API = 'https://dummyjson.com/quotes/random';
const CATEGORIES_API = 'https://dummyjson.com/products/categories';

export interface Quote {
  id: number;
  quote: string;
  author: string;
}

export interface Category {
  slug: string;
  name: string;
  url: string;
}

export const api = {
  async getMotivationalQuote(): Promise<Quote> {
    const response = await fetch(QUOTE_API);
    if (!response.ok) throw new Error('Falha ao buscar frase motivacional');
    return response.json() as Promise<Quote>;
  },

  async getCategories(): Promise<Category[]> {
    const response = await fetch(CATEGORIES_API);
    if (!response.ok) throw new Error('Falha ao buscar categorias');
    return response.json() as Promise<Category[]>;
  },
};
