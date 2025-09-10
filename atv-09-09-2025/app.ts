import readlinesync = require('readline-sync');
import { ArraySimples } from './model/class';


const arrayVazio: [] = [];
const todosIguais = [1, 1, 1, 1, 1];
const aleatorio = [1, 2, 2, 3, 4, 4, 5, 6, 7, 7, 8, 9];
const tiposDifRep = [1, 'a', 'b', 2, 'c', 1, 3, 'd', 2, 4];

const array1 = new ArraySimples(arrayVazio);
const array2 = new ArraySimples(todosIguais);
const array3 = new ArraySimples(aleatorio);
const array4 = new ArraySimples(tiposDifRep);

console.log('teste array vazio: ', array1.removeDuplicados());
console.log('teste array todos iguais: ', array2.removeDuplicados());
console.log('teste array aleatorio: ', array3.removeDuplicados());
console.log('teste array tipos diferentes e repetidos: ', array4.removeDuplicados());       
