export const fetchProduct = async (id) => {
  // seu código aqui
  const url = `https://api.mercadolibre.com/items/${id}`;
  if (!id) {
    throw new Error('ID não informado');
  }
  const response = await fetch(url);
  const productCart = await response.json();
  return productCart;
};

export const fetchProductsList = async (QUERY) => {
  // seu código aqui
  if (!QUERY) {
    throw new Error('Termo de busca não informado');
  }
  const url = 'https://api.mercadolibre.com/sites/MLB/search?q=';
  const response = await fetch(`${url}${QUERY}`);
  const productCart = await response.json();
  return productCart.results;
};
