import { searchCep } from './helpers/cepFunctions';
<<<<<<< HEAD
import { fetchProductsList } from './helpers/fetchFunctions';
import { createProductElement } from './helpers/shopFunctions';
=======
import { createProductElement } from './helpers/shopFunctions';
import { fetchProductsList } from './helpers/fetchFunctions';
>>>>>>> 83fa239160b7e205d772fc0a5489d8896d19a362
import './style.css';

document.querySelector('.cep-button').addEventListener('click', searchCep);

// Requisito 3, 4 e 5.
const pageLoading = () => {
  const p = document.createElement('p');
  const products = document.querySelector('.products');
  p.innerHTML = 'carregando...';
  p.classList.add('loading');
  products.appendChild(p);
};
const removeText = () => {
  const p = document.querySelector('.loading');
  p.remove();
};
const loadingProducts = async () => {
  pageLoading();
  const products = document.querySelector('.products');
  try {
    const listProduct = await fetchProductsList('computador');
    listProduct.forEach((product) => {
      const section = createProductElement(product);
      products.appendChild(section);
    });
  } catch {
    const paragraph = document.createElement('p');
    paragraph.innerHTML = 'Algum erro ocorreu, recarregue a página e tente novamente';
    paragraph.classList.add('error');
    sectionProducts.appendChild(paragraph);
  }
  removeText();
};
<<<<<<< HEAD
=======

>>>>>>> 83fa239160b7e205d772fc0a5489d8896d19a362
window.onload = () => {
  loadingProducts();
};
