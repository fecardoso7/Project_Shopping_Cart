import { searchCep } from './helpers/cepFunctions';
import { fetchProductsList } from './helpers/fetchFunctions';
import { createProductElement } from './helpers/shopFunctions';
import './style.css';

document.querySelector('.cep-button').addEventListener('click', searchCep);

// Requisito 3
const products = document.querySelector('.products');

const productListning = async () => {
  const productsList = await fetchProductsList('computador');
  productsList.forEach((product) => {
    products.appendChild(createProductElement(product));
  });
};
productListning();
