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

// 3° requisito - Listagem de produtos
const productsList = async () => {
  textload();
  const productsSec = document.querySelector('.products');
  try {
    const arrayProducts = await fetchProductsList('computador');
    arrayProducts.forEach((product) => {
      const section = createProductElement(product);
      productsSec.appendChild(section);
    });
  } catch {
    const p = document.createElement('p');
    p.innerHTML = 'Algum erro ocorreu, recarregue a página e tente novamente';
    p.classList.add('error');
    productsSec.appendChild(p);
  }
  removeLoadingText();
};

window.onload = () => {
  productsList();
};
