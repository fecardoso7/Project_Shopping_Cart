import './mocks/fetchSimulator';
import { fetchProductsList } from '../helpers/fetchFunctions';
import computadorSearch from './mocks/search';

// implemente seus testes aqui
describe('Teste a função fetchProductsList', () => {
	it('fetchProductsList é uma função', () => {
  
	  expect(typeof fetchProductsList).toBe('function');
	});
  
	it('fetch é chamado ao executar fetchProductsList', async () => {
	  await fetchProductsList('computador');
	  expect(fetch).toHaveBeenCalled();
	});
  
	it('fetch é chamado com o endpoint correto ao executar fetchProductsList', async () => {
	  await fetchProductsList('computador');
	  expect(fetch).toHaveBeenCalledWith("https://api.mercadolibre.com/sites/MLB/search?q=computador");
	});
  
	it('A função é uma estrutura de dados igual ao objeto "computadorSearch" ', async () => {
	 const functionProducts = await fetchProductsList('computador');
	 expect(functionProducts).toEqual(computadorSearch);
	});
  
	// it('...', () => {
	// });
	it('Teste se o retorno da função fetchProductsList com o argumento computador', async () => {
		const search = await fetchProductsList('computador');
		expect(search).toEqual(computadorSearch);
	  });
	
	  it('Testa o retorno ao chamar a função sem argumento', async () => {
		expect(fetchProductsList()).rejects.toThrow('Termo de busca não informado');
	  });
  });