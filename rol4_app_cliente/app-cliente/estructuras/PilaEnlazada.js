import Nodo from './Nodo';

//pila enlazada porque el ultimo que entra es el primero que sale
export default class PilaEnlazada {
  #tope;
  #tamano;

  constructor() {
    this.#tope = null;
    this.#tamano = 0;
  }

  //pone un valor nuevo en la cima de la pila
  push(dato) {}

  //quita el elemento de la cima y lo retorna
  pop() {}

  //devuelve el dato de arriba sin quitarlo de la pila solo consulta
  peek() {}

  //comprueba si la pila esta vacia
  estaVacia() {}

  //devuelve cuantos elementos tiene la pila
  tamano() {
    return this.#tamano;
  }

  //muestra los elementos de la pila
  mostrar() {}

  //vacia la pila eliminando cada nodo
  destruir() {}
}