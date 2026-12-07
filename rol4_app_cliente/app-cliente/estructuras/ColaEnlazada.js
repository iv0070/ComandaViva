import Nodo from './Nodo';

//cola enlazada el primero que entra es el primero que sale (como la fila del banco)
export default class ColaEnlazada {
  // frente es el primero de la fila, final es el ultimo
  #frente;
  #final;
  #tamano;

  //la cola empieza vacia
  constructor() {
    this.#frente = null;
    this.#final = null;
    this.#tamano = 0;
  }

  // agrega un dato al final de la cola
  enqueue(dato) {
    const nuevo = new Nodo(dato);
    if (this.estaVacia()) {
      //si no habia nadie el nuevo es el frente y el final a la vez
      this.#frente = nuevo;
      this.#final = nuevo;
    } else {
      //si ya habia gente el ultimo apunta al nuevo y el nuevo queda de ultimo
      this.#final.siguiente = nuevo;
      this.#final = nuevo;
    }
    this.#tamano++;
  }

  //saca y devuelve el dato del frente lanza error si esta vacia
  dequeue() {
    if (this.estaVacia()) throw new Error('Cola vacia: no hay nada que sacar');
    const nodo = this.#frente;
    // el frente ahora es el que seguia
    this.#frente = nodo.siguiente;
    //si se vacio el final tampoco puede quedar apuntando a nada
    if (this.#frente === null) this.#final = null;
    nodo.siguiente = null;
    this.#tamano--;
    return nodo.dato;
  }

  // devuelve el dato del frente sin sacarlo, null si esta vacia
  front() {
    return this.estaVacia() ? null : this.#frente.dato;
  }

  // dice si no hay nodos
  estaVacia() {
    return this.#frente === null;
  }

  // cantidad de nodos
  tamano() {
    return this.#tamano;
  }

  // devuelve un arreglo del frente al final
  mostrar() {
    const lista = [];
    let actual = this.#frente;
    while (actual !== null) {
      lista.push(actual.dato);
      actual = actual.siguiente;
    }
    return lista;
  }

  //vacia la cola nodo por nodo
  destruir() {
    while (!this.estaVacia()) this.dequeue();
  }
}