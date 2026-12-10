import Nodo from './Nodo';

//pila enlazada el ultimo que entra es el primero que sale (como una pila de platos)
export default class PilaEnlazada {
  //tope es el nodo de arriba, tamano cuenta cuantos nodos hay
  #tope;
  #tamano;

  //la pila empieza vacia
  constructor() {
    this.#tope = null;
    this.#tamano = 0;
  }

  //mete un dato arriba de la pila
  push(dato) {
    const nuevo = new Nodo(dato);
    //el nuevo apunta al que estaba arriba
    nuevo.siguiente = this.#tope;
    //ahora el nuevo es el tope
    this.#tope = nuevo;
    this.#tamano++;
  }

  //saca el dato de arriba y lo devuelve, lanza error si esta vacia
  pop() {
    if (this.estaVacia()) throw new Error('Pila vacia: no hay nada que sacar');
    const nodo = this.#tope;
    //el tope ahora es el que estaba debajo
    this.#tope = nodo.siguiente;
    nodo.siguiente = null;
    this.#tamano--;
    return nodo.dato;
  }

  //ve el dato de arriba sin sacarlo, null si esta vacia
  peek() {
    if (this.estaVacia()) return null;
    return this.#tope.dato;
  }

  //dice si la pila no tiene nada
  estaVacia() {
    return this.#tope === null;
  }

  //dice cuantos datos hay en la pila
  tamano() {
    return this.#tamano;
  }

  //devuelve un arreglo de la cima hasta la base
  mostrar() {
    const lista = [];
    let actual = this.#tope;
    while (actual !== null) {
      lista.push(actual.dato);
      actual = actual.siguiente;
    }
    return lista;
  }

  //vacia toda la pila sacando nodo por nodo
  destruir() {
    while (!this.estaVacia()) {
      this.pop();
    }
  }
}