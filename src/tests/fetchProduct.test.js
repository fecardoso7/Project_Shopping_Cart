import './mocks/fetchSimulator';
import { fetchProduct } from '../helpers/fetchFunctions';
import product from './mocks/product';

// implemente seus testes aqui
describe('Teste a função fetchProduct', () => {
  it('...', () => {
	it('fetchProduct é uma função', () => {
		expect(typeof fetchProduct).toBe('function');
	  });
	  it('fetch é chamado ao executar fetchProduct', () => {
		fetchProduct('MLB1405519561');
		expect(fetch).toHaveBeenCalled();
	  });
	  it('fetch é chamado com o endpoint', () => {
		fetchProduct('MLB1405519561');
		expect(fetch).toHaveBeenCalledWith("https://api.mercadolibre.com/items/MLB1405519561");
	
	  });
	  it('Testa o retorno da função fetchProduct com o argumento MLB1405519561', async () => {
		const data = await fetchProduct('MLB1405519561');
		expect(data).toEqual(product);
	  });
	
	  it('Testa o retorno ao chamar a função sem argumento e retorna erro.', async () => {
		expect(fetchProduct()).rejects.toThrow('ID não informado');
	  });
	
	});
  });
