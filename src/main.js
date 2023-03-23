import { searchCep } from './helpers/cepFunctions';
import { createProductElement } from './helpers/shopFunctions';
import './style.css';

document.querySelector('.cep-button').addEventListener('click', searchCep);

// Requisito 3, 4 e 5.

// 4° requisito.
const textoCarregando = () => {
  const p = document.createElement('p');
  const sectionProducts = document.querySelector('.products');
  p.innerHTML = 'carregando...';
  p.classList.add('loading');
  sectionProducts.appendChild(p);
};

const delLoadingText = () => {
  const p = document.querySelector('.loading');
  p.remove();
};

// 3° requisito.
const productsLoad = async () => {
  textoCarregando();
  const sectionProducts = document.querySelector('.products');
  try {
    const arrayProducts = await fetchProductsList('computador');
    arrayProducts.forEach((product) => {
      const section = createProductElement(product);
      sectionProducts.appendChild(section);
    });
  } catch {
    const p = document.createElement('p');
    p.innerHTML = 'Algum erro ocorreu, recarregue a página e tente novamente';
    p.classList.add('error');
    sectionProducts.appendChild(p);
  }
  delLoadingText();
};

window.onload = () => {
  productsLoad();
};
