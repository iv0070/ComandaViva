#include "Cola.h"
#include <iostream>
#include <stdexcept>


// Constructor: reserva el arreglo e inicia frente y fin en 0
Cola::Cola(int capacidad) {
    this->capacidad = capacidad;
    datos = new Comanda[capacidad];
    frente = 0;
    fin = 0;
}

// Destructor: libera el arreglo reservado con new
Cola::~Cola() {
    delete[] datos;
}

// TODO: escribir en datos[fin], avanzar fin. Si esta llena, throw std::runtime_error
void Cola::enqueue(const Comanda& x) {
}

// TODO: devolver datos[frente], avanzar frente. Si esta vacia, throw std::runtime_error
Comanda Cola::dequeue() {
    return Comanda();
}

// TODO: devolver datos[frente] sin sacarlo. Si esta vacia, devolver Comanda()
Comanda Cola::front() const {
    return Comanda();
}

// TODO: true si no hay elementos
bool Cola::estaVacia() const {
    return true;
}

// TODO: cantidad de elementos actuales
int Cola::tamano() const {
    return 0;
}

// TODO: imprimir de frente a fin
void Cola::mostrar() const {
}