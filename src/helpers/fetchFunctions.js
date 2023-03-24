export const fetchProduct = async (id) => {
  // seu código aqui
  if (!id) throw new Error('ID não informado');
  const url = `https://api.mercadolibre.com/items/${id}`;
  const data = await fetch(url)
    .then((response) => response.json());
  return data;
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
