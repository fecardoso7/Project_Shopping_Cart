import './style.css';
import { createCartProductElement, createProductElement } from './helpers/shopFunctions';
import { fetchProduct, fetchProductsList } from './helpers/fetchFunctions';
import { getSavedCartIDs, saveCartID } from './helpers/cartFunctions';

document.querySelector('.cep-button').addEventListener('click', searchCep);

const products = document.querySelector('.products');

const createProductsList = async () => {
  const result = await fetchProductsList('computador');
  result.map((produto) => products.appendChild(createProductElement(produto)));
};

const loadingText = () => {
  const loading = document.createElement('h1');
  loading.className = 'loading';
  loading.innerHTML = 'Carregando...';
  products.appendChild(loading);
};

const removeLoading = () => {
  const loading = document.querySelector('.loading');
  products.removeChild(loading);
};

const loadingScreen = async () => {
  try {
    loadingText();
    await createProductsList();
    removeLoading();
  } catch (error) {
    const erro = document.createElement('h1');
    erro.className = 'error';
    erro.innerText = 'Algum erro ocorreu, recarregue a página e tente novamente';
    return products.appendChild(erro);
  }
};

const buttonsAdd = async () => {
  await loadingScreen();
  const allButtons = document.querySelectorAll('.product__add');
  const cart = document.querySelector('.cart__products');

  allButtons.forEach((button) => button.addEventListener('click', async () => {
    console.log(button);
    const product = button.parentNode;
    const idProduct = product.firstChild.innerHTML;
    saveCartID(idProduct);
    const productInfo = await fetchProduct(idProduct);
    console.log(productInfo);
    cart.appendChild(createCartProductElement(productInfo));
  }));
};

window.addEventListener('load', async () => {
  await buttonsAdd();
  const cartItems = await getSavedCartIDs();
  cartItems.map(async (item) => {
    const productInfo = await fetchProduct(item);
    const cart = document.querySelector('.cart__products');
    cart.appendChild(createCartProductElement(productInfo));
  });
});
