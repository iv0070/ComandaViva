#include "Cola.h"
#include <iostream>
#include <stdexcept>

//constructor: reserva el arreglo e inicia frente, fin y cantidad en 0
Cola::Cola(int capacidad) {
    if (capacidad <= 0) {
        throw std::runtime_error("Capacidad invalida");
    }
    this->capacidad = capacidad;
    datos = new Comanda[capacidad];
    frente = 0;
    fin = 0;
    cantidad = 0;
}

//destructor: libera el arreglo reservado con new[]
Cola::~Cola() {
    delete[] datos;
}

//enqueue: escribe en datos[fin] y avanza fin (con vuelta al inicio)
void Cola::enqueue(const Comanda& x) {
    if (estaLlena()) {
        throw std::runtime_error("Cola llena: no se puede agregar");
    }
    datos[fin] = x;
    fin = (fin + 1) % capacidad;   //si llega al final, vuelve a 0
    cantidad++;
}

//dequeue: lee datos[frente] y avanza frente (con vuelta al inicio)
Comanda Cola::dequeue() {
    if (estaVacia()) {
        throw std::runtime_error("Cola vacia: no hay nada que sacar");
    }
    Comanda dato = datos[frente];
    frente = (frente + 1) % capacidad;
    cantidad--;
    return dato;
}

//front: devuelve datos[frente] sin sacarlo; Comanda vacia si no hay nada
Comanda Cola::front() const {
    if (estaVacia()) {
        return Comanda();
    }
    return datos[frente];
}

//estaVacia: true si no hay elementos
bool Cola::estaVacia() const {
    return cantidad == 0;
}

//estaLlena: true si se alcanzo la capacidad
bool Cola::estaLlena() const {
    return cantidad == capacidad;
}

//tamano: cantidad de elementos actuales
int Cola::tamano() const {
    return cantidad;
}

//mostrar: imprime de frente a fin, recorriendo con la vuelta circular
void Cola::mostrar() const {
    if (estaVacia()) {
        std::cout << "(cola vacia)\n";
        return;
    }
    for (int i = 0; i < cantidad; i++) {
        int pos = (frente + i) % capacidad;
        std::cout << "[" << datos[pos].idOrden << " | "
                  << datos[pos].estacion << " | "
                  << datos[pos].idPlato << " x"
                  << datos[pos].cantidad << "] ";
    }
    std::cout << "\n";
}