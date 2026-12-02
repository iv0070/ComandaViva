export default class Nodo {
  #valor;
  #siguiente;

  constructor(valor) {
    // valor = { id, nombre, precio, estacion }
    
    this.#valor = valor;
    this.#siguiente = null;
  }

  // Devuelve el plato guardado en este nodo
  get valor() {
    return this.#valor;
  }

  // Permite reemplazar el plato guardado (ej. editar precio)
  set valor(nuevoValor) {
    this.#valor = nuevoValor;
  }

  // Devuelve el siguiente nodo de la cadena (o null si es el último)
  get siguiente() {
    return this.#siguiente;
  }

  // Enlaza este nodo con el siguiente de la cadena
  set siguiente(nodo) {
    this.#siguiente = nodo;
  }
}