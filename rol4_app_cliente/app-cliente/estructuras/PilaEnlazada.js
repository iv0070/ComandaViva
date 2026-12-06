import Nodo from './Nodo';

//pila enlazada: el ultimo que entra es el primero que sale (como una pila de platos)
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
    //creo el nodo nuevo
    const nuevo = new Nodo(dato);
    //el nuevo apunta al que estaba arriba
    nuevo.siguiente = this.#tope;
    //ahora el nuevo es el tope
    this.#tope = nuevo;
    //sumo uno al tamano
    this.#tamano++;
  }

  //saca el dato de arriba y lo devuelve
  pop() {
    //caso limite, si esta vacia no hay nada que sacar
    if (this.estaVacia()) return null;
    //guardo el nodo de arriba
    const nodo = this.#tope;
    //el tope ahora es el que estaba debajo
    this.#tope = nodo.siguiente;
    //desconecto el nodo viejo
    nodo.siguiente = null;
    //resto uno al tamano
    this.#tamano--;
    return nodo.dato;
  }

  //ve el dato de arriba pero no lo saca
  peek() {
    //si esta vacia devuelvo null
    if (this.estaVacia()) return null;
    return this.#tope.dato;
  }

  // dice si la pila no tiene nada
  estaVacia() {
    return this.#tope === null;
  }

  // dice cuantos datos hay en la pila
  tamano() {
    return this.#tamano;
  }

  //devuelve un arreglo con los datos desde el tope hasta el fondo
  mostrar() {
    const lista = [];
    // empiezo en el tope
    let actual = this.#tope;
    //recorro hasta que ya no haya mas nodos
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