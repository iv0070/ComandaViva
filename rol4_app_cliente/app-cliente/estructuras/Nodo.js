//nodo de la lista enlazada
//los atributos son privados (#) y se usan con get y set
export default class Nodo {
  #dato;
  #siguiente;

  constructor(dato) {
    this.#dato = dato;
    this.#siguiente = null;
  }

  //devuelve el dato que guarda el nodo
  get dato() {
    return this.#dato;
  }

  //devuelve el nodo que sigue
  get siguiente() {
    return this.#siguiente;
  }

  //cambia el nodo que sigue
  set siguiente(nodo) {
    this.#siguiente = nodo;
  }
}