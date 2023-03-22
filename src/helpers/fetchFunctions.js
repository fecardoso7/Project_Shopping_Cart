export const fetchProduct = () => {
  // seu código aqui
};

export const fetchProductsList = async (QUERY) => {
  // seu código aqui
  if (!QUERY) {
    throw new Error('Termo de busca não informado');
  }
  const url = `https://api.mercadolibre.com/sites/MLB/search?q=${QUERY}`;
  const response = await fetch(url);
  const data = await response.json();
  return data.results;
};
