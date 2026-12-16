import Nodo from './Nodo';

//cola hecha con nodos enlazados, el primero que entra es el primero que sale
export default class ColaEnlazada {
  //frente es el primer nodo, final es el ultimo, cantidad cuantos hay (privados con #)
  #frente = null;
  #final = null;
  #cantidad = 0;

  //agrego un nodo al final, es O(1) porque tengo el puntero final
  enqueue(x) {
    const nuevo = new Nodo(x);
    if (this.estaVacia()) this.#frente = nuevo;
    else this.#final.siguiente = nuevo;
    this.#final = nuevo;
    this.#cantidad++;
  }

  //saco el primer nodo, es O(1) porque solo muevo el frente al siguiente
  dequeue() {
    if (this.estaVacia()) throw new Error('La cola esta vacia');
    const dato = this.#frente.dato;
    this.#frente = this.#frente.siguiente;
    //si ya no quedan nodos, el final tambien queda en null
    if (this.#frente === null) this.#final = null;
    this.#cantidad--;
    return dato;
  }

  //devuelve el primero sin sacarlo, si esta vacia devuelve null
  front() {
    return this.estaVacia() ? null : this.#frente.dato;
  }

  //true si no hay nodos
  estaVacia() {
    return this.#cantidad === 0;
  }

  //cuantos nodos hay
  tamano() {
    return this.#cantidad;
  }

  //recorro todos los nodos y devuelvo un arreglo con los valores (la pantalla de avisos lo usa con map)
  mostrar() {
    const valores = [];
    for (let actual = this.#frente; actual !== null; actual = actual.siguiente) {
      valores.push(actual.dato);
    }
    return valores;
  }

  //vacia toda la cola sacando nodo por nodo (es el destructor como en C++)
  destruir() {
    while (!this.estaVacia()) {
      this.dequeue();
    }
  }
}