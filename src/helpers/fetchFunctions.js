export const fetchProduct = async (id) => {
  // seu código aqui
<<<<<<< HEAD
  const url = `https://api.mercadolibre.com/items/${id}`;
  if (!id) {
    throw new Error('ID não informado');
  }
  const response = await fetch(url);
  const data = await response.json();
=======
  if (!id) throw new Error('ID não informado');
  const url = `https://api.mercadolibre.com/items/${id}`;
  const data = await fetch(url)
    .then((response) => response.json());
>>>>>>> 83fa239160b7e205d772fc0a5489d8896d19a362
  return data;
};

export const fetchProductsList = async (QUERY) => {
  // seu código aqui
  if (!QUERY) {
    throw new Error('Termo de busca não informado');
  }
<<<<<<< HEAD
  const url = 'https://api.mercadolibre.com/sites/MLB/search?q=';
  const response = await fetch(`${url}${QUERY}`);
=======
  const url = `https://api.mercadolibre.com/sites/MLB/search?q=${QUERY}`;
  const response = await fetch(url);
>>>>>>> 83fa239160b7e205d772fc0a5489d8896d19a362
  const data = await response.json();
  return data.results;
};
