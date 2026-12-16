//nodo con atributos privados (#) solo se tocan con get y set
export default class Nodo {
  #dato;
  #siguiente;

  constructor(dato) {
    this.#dato = dato;
    this.#siguiente = null;
  }

  //leer el dato
  get dato() {
    return this.#dato;
  }

  //leer y cambiar a cual nodo apunta
  get siguiente() {
    return this.#siguiente;
  }
  set siguiente(nodo) {
    this.#siguiente = nodo;
  }
}