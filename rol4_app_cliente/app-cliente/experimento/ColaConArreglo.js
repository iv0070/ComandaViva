//cola hecha con un arreglo normal de js, solo sirve para comparar contra mi cola enlazada
export default class ColaConArreglo {
  //el arreglo donde guardo los elementos, es privado con #
  #datos = [];

  //agrego al final con push, eso es O(1)
  enqueue(x) {
    this.#datos.push(x);
  }

  //saco el primero con shift, al quitarlo se mueven todos los demas, eso es O(n)
  dequeue() {
    if (this.estaVacia()) throw new Error('La cola esta vacia');
    return this.#datos.shift();
  }

  //devuelve el primero sin sacarlo, si esta vacia devuelve null
  front() {
    return this.estaVacia() ? null : this.#datos[0];
  }

  //true si no hay elementos
  estaVacia() {
    return this.#datos.length === 0;
  }

  //cuantos elementos hay
  tamano() {
    return this.#datos.length;
  }

  //devuelve los elementos como texto
  mostrar() {
    return this.#datos.join(' -> ');
  }
}