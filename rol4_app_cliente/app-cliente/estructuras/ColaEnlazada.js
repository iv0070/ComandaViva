import Nodo from './Nodo';

//cola enlazada, el primero que entra es el primero que sale
export default class ColaEnlazada {
  #frente;
  #final;
  #tamano;

  constructor() {
    this.#frente = null;
    this.#final = null;
    this.#tamano = 0;
  }

  //mete un dato al final de la cola
  enqueue(dato) {}

  // saca el dato del frente y lo retorna
  dequeue() {}

  //devuelve el dato del frente sin sacarlo
  front() {}

  //comprueba si la cola esta vacia
  estaVacia() {}

  //devuelve cuantos elementos tiene la cola
  tamano() {
    return this.#tamano;
  }

  //aqui muestra los elementos de la cola
  mostrar() {}

  //vacia la cola porque eliminan cada nodo
  destruir() {}
}