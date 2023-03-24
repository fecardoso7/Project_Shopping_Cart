

import './mocks/fetchSimulator';
import { fetchProduct } from '../helpers/fetchFunctions';
import product from './mocks/product';

// implemente seus testes aqui
describe('Teste a função fetchProduct', () => {
  
  it('Testa se fetchProduct é uma função', () => {
    expect(typeof fetchProduct).toBe('function');
  });

  it('Teste se, ao chamar a função fetchProduct com o argumento do produto MLB1405519561 e testa se fetch foi chamada', async () => {
    await fetchProduct('MLB1405519561');
    expect(fetch).toHaveBeenCalled();
  });

  it('Testa se ao chamar a função fetchProduct com o argumento do produto MLB1405519561 a funcao utiliza o end point correto', async () => {
    await fetchProduct('MLB1405519561');
    expect(fetch).toHaveBeenCalledWith("https://api.mercadolibre.com/items/MLB1405519561");
  });

  it('o retorno da função fetchProduct com o argumento do produto "MLB1405519561" é uma estrutura de dados igual ao objeto produto que já está importado no arquivo ', async () => {
    expect(await fetchProduct("MLB1405519561")).toEqual(product);
  });

  it('Verifica se ao chamar a função fetchProduct sem argumento, retorna um erro com a mensagem: "ID não informado"', async () => {
    expect(await fetchProduct()).toThrowError('ID não informado');
  });
});