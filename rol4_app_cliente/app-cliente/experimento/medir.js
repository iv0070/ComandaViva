import ColaConArreglo from './ColaConArreglo';

//los tres tamanos de n que pide el experimento
export const TAMANOS = [1000, 10000, 100000];
//cuantas veces saco el primero en cada medicion
const SALIDAS = 500;
//repito la medicion varias veces y saco el promedio
const REPETICIONES = 5;

//llena una cola con n elementos (esto no se mide) y mide solo las salidas
function medirUna(ClaseCola, n) {
  let total = 0;
  for (let r = 0; r < REPETICIONES; r++) {
    const cola = new ClaseCola();
    for (let i = 0; i < n; i++) cola.enqueue(i);
    const inicio = performance.now();
    for (let k = 0; k < SALIDAS; k++) cola.dequeue();
    total += performance.now() - inicio;
  }
  return total / REPETICIONES;
}

//mide las dos colas con cada tamano y devuelve una fila por cada n
export function correrExperimento(ColaEnlazada) {
  return TAMANOS.map((n) => ({
    n,
    enlazada: medirUna(ColaEnlazada, n),
    arreglo: medirUna(ColaConArreglo, n),
  }));
}