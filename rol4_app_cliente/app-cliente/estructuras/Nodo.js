//el nodo es como una cajita que guarda un dato
//y tiene una flecha que apunta al nodo que sigue
//los atributos llevan# para que sean privados (nadie los toca de afuera)
export default class Nodo {
  #dato;
  #siguiente;

  //al crear el nodo le pasamos el dato y todavia no apunta a nadie
  constructor(dato) {
    this.#dato = dato;
    this.#siguiente = null;
  }

  //sirve para leer el dato del nodo
  get dato() {
    return this.#dato;
  }

  //sirve para saber cual es el nodo que sigue
  get siguiente() {
    return this.#siguiente;
  }

  //sirve para cambiar el nodo al que apunta
  set siguiente(nodo) {
    this.#siguiente = nodo;
  }
}