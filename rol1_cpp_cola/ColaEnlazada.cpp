#include "ColaEnlazada.h"
#include <iostream>
#include <stdexcept>

//Constructor: deja la cola vacía (frente y fin en nullptr)
ColaEnlazada::ColaEnlazada() {
    frente = nullptr;
    fin = nullptr;
    cantidad = 0;
}

//TODO: recorrer los nodos y hacer delete de cada uno
ColaEnlazada::~ColaEnlazada() {
}

//TODO: crear un Nodo y engancharlo después de fin
void ColaEnlazada::enqueue(const Comanda& x) {
}

//TODO: sacar el nodo del frente, liberarlo y devolver su dato. Error si esta vacia
Comanda ColaEnlazada::dequeue() {
    return Comanda();
}

//TODO: devolver el dato del frente, o Comanda() si esta vacia
Comanda ColaEnlazada::front() const {
    return Comanda();
}

//TODO: true si frente es nullptr
bool ColaEnlazada::estaVacia() const {
    return true;
}

//TODO: devolver cantidad
int ColaEnlazada::tamano() const {
    return 0;
}

//TODO: recorrer desde frente imprimiendo cada dato
void ColaEnlazada::mostrar() const {
}