/* 
Almacenar el resto de los elementos de un arreglo sin tomar en cuenta los dos primeros 
elementos de un arreglo, mediante desestructuración.1
*/
const vec =[1,2,3,4,5];
const [x,y,...resto]=vec;
console.log(resto);