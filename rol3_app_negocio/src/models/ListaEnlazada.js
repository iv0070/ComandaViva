import Nodo from './Nodo';

export default class ListaEnlazada {
  #cabeza;
  #cola;
  #tamano;

  constructor() {
    this.#cabeza = null;
    this.#cola = null;
    this.#tamano = 0;
  }

  agregarAlInicio(x) {
    // TODO: crear un Nodo con x, apuntar su siguiente a la cabeza actual,
    // volverlo la nueva cabeza (y cola si la lista estaba vacía), sumar tamaño
  }

  agregarAlFinal(x) {
    // TODO: crear un Nodo con x, enlazarlo después de la cola actual,
    // volverlo la nueva cola (y cabeza si la lista estaba vacía), sumar tamaño
  }

  insertarDespuesDe(ref, x) {
    // TODO: buscar el nodo cuyo valor.nombre === ref
    // si no existe, devolver false
    // si existe, crear un Nodo con x e insertarlo justo después
  }

  buscar(x) {
    // TODO: recorrer la lista comparando valor.nombre === x
    // devolver el nodo encontrado, o null si no existe
  }

  eliminar(x) {
    // TODO: recorrer buscando valor.nombre === x
    // reenlazar el nodo anterior con el siguiente del eliminado
    // actualizar cabeza/cola si corresponde, devolver true o false
  }

  tamano() {
    // TODO: devolver el número de platillos actuales
  }

  estaVacia() {
    // TODO: devolver true si no hay ningún nodo
  }

  mostrar() {
    // TODO: recorrer la lista e imprimir/devolver cada platillo en orden
  }

  contarRecursivo(nodo = this.#cabeza) {
    // TODO: caso base nodo null -> 0; caso recursivo 1 + contarRecursivo(nodo.siguiente)
  }

  sumaRecursivaPrecios(nodo = this.#cabeza) {
    // TODO: caso base nodo null -> 0
    // caso recursivo: nodo.valor.precio + sumaRecursivaPrecios(nodo.siguiente)
    // (esta es la "suma recursiva de precios para el combo del día" que pide tu rol)
  }

  mostrarAlReves(nodo = this.#cabeza) {
    // TODO: caso base nodo null -> no hacer nada
    // caso recursivo: primero mostrarAlReves(nodo.siguiente), luego mostrar nodo.valor
  }
}