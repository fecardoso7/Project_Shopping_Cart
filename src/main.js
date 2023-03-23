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

const charging = () => {
  const carregando = document.createElement('h1');
  carregando.innerHTML = 'Carregando...';
  carregando.classList.add('loading');
  productListning.appendChild(loading);
};

const loadingDel = () => {
  const carregando = document.querySelector('.loading');
  carregando.remove();
};

const productsList = async () => {
  charging();
  try {
    const productsFilter = await fetchProductsList('computador');
    productsFilter.forEach((element) => {
      const showProduct = createProductElement(element);
      productListning.appendChild(showProduct);
    });
  } catch {
    const carregando = document.createElement('span');
    carregando.innerHTML = 'Algum erro ocorreu, recarregue a página e tente novamente';
    carregando.className = 'error';
    productListning.appendChild(carregando);
  }
  loadingDel();
};

window.onload = () => {
  productsList();
};
