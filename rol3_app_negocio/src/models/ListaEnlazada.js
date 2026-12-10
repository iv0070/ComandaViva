import Nodo from './Nodo';

export default class ListaEnlazada {
  #cabeza;
  #cola;
  #tamano;
  #traza;

  constructor() {
    this.#cabeza = null;
    this.#cola = null;
    this.#tamano = 0;
    this.#traza = []; // rastro de entradas/salidas de la última mostrarAlReves()
  }

  agregarAlInicio(x) {
    const nuevo = new Nodo(x);
    nuevo.siguiente = this.#cabeza;
    this.#cabeza = nuevo;
    if (this.#cola === null) {
      this.#cola = nuevo; // la lista estaba vacía: este nodo también es la cola
    }
    this.#tamano++;
  }

  agregarAlFinal(x) {
    const nuevo = new Nodo(x);
    if (this.#cola === null) {
      // lista vacía: el nuevo nodo es cabeza y cola a la vez
      this.#cabeza = nuevo;
      this.#cola = nuevo;
    } else {
      this.#cola.siguiente = nuevo;
      this.#cola = nuevo;
    }
    this.#tamano++;
  }

  insertarDespuesDe(ref, x) {
    const nodoRef = this.buscar(ref);
    if (nodoRef === null) return false; // ref no existe
    const nuevo = new Nodo(x);
    nuevo.siguiente = nodoRef.siguiente;
    nodoRef.siguiente = nuevo;
    if (nodoRef === this.#cola) {
      this.#cola = nuevo; // insertamos después del último: el nuevo es la nueva cola
    }
    this.#tamano++;
    return true;
  }

  buscar(x) {
    let actual = this.#cabeza;
    while (actual !== null) {
      if (actual.valor.nombre === x) return actual;
      actual = actual.siguiente;
    }
    return null; // no encontrado
  }

  eliminar(x) {
    let anterior = null;
    let actual = this.#cabeza;
    while (actual !== null) {
      if (actual.valor.nombre === x) {
        if (anterior === null) {
          this.#cabeza = actual.siguiente; // eliminamos la cabeza
        } else {
          anterior.siguiente = actual.siguiente;
        }
        if (actual === this.#cola) {
          this.#cola = anterior; // eliminamos la cola (queda null si la lista quedó vacía)
        }
        this.#tamano--;
        return true;
      }
      anterior = actual;
      actual = actual.siguiente;
    }
    return false; // x no existe
  }

  tamano() {
    return this.#tamano;
  }

  estaVacia() {
    return this.#tamano === 0;
  }

  mostrar() {
    const resultado = [];
    let actual = this.#cabeza;
    while (actual !== null) {
      resultado.push(actual.valor);
      actual = actual.siguiente;
    }
    return resultado; // arreglo en orden normal, para dibujar "La Carta"
  }

  contarRecursivo(nodo = this.#cabeza) {
    if (nodo === null) return 0;
    return 1 + this.contarRecursivo(nodo.siguiente);
  }

  sumaRecursivaPrecios(nodo = this.#cabeza) {
    if (nodo === null) return 0;
    return nodo.valor.precio + this.sumaRecursivaPrecios(nodo.siguiente);
  }

  mostrarAlReves(nodo = this.#cabeza, esLlamadaInicial = true) {
    if (esLlamadaInicial) {
      this.#traza = []; // cada llamada "de verdad" empieza una traza nueva
    }
    this.#traza.push({ tipo: 'entra', nombre: nodo ? nodo.valor.nombre : null });

    if (nodo === null) {
      this.#traza.push({ tipo: 'sale', nombre: null });
      return []; // caso base
    }

    const resto = this.mostrarAlReves(nodo.siguiente, false);
    this.#traza.push({ tipo: 'sale', nombre: nodo.valor.nombre });
    return [...resto, nodo.valor];
  }

  obtenerTraza() {
  return [...this.#traza]; 
  }
}