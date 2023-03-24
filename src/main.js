import { searchCep } from './helpers/cepFunctions';
import { getSavedCartIDs } from './helpers/cartFunctions';
import { fetchProductsList } from './helpers/fetchFunctions';
import { createProductElement } from './helpers/shopFunctions';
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
    products.appendChild(paragraph);
  }
  removeText();
};

const getSavedCartProducts = () => {
  const getSavedCart = getSavedCartIDs();
  const promisesMap = getSavedCart.map((id) => fetchProduct(id));
  Promise.all(promisesMap)
    .then((data) => data.forEach((product) => {
      const li = createCartProductElement(product);
      const ol = document.querySelector('.cart__products');
      ol.appendChild(li);
    }));
};

window.onload = () => {
  loadingProducts();
  getSavedCartProducts();
};
