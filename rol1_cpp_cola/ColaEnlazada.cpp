#include "ColaEnlazada.h"
#include <iostream>
#include <stdexcept>

//Constructor: deja la cola vacia (frente y fin en nullptr)
ColaEnlazada::ColaEnlazada() {
    frente = nullptr;
    fin = nullptr;
    cantidad = 0;
}

//Destructor: libera todos los nodos uno por uno
ColaEnlazada::~ColaEnlazada() {
    while (frente != nullptr) {
        Nodo* aux = frente;       //guardo el nodo actual
        frente = frente->siguiente; //avanzo el frente
        delete aux;               //libero el nodo guardado
    }
    fin = nullptr;
    cantidad = 0;
}

// enqueue: agrega un nodo al final de la cola
void ColaEnlazada::enqueue(const Comanda& x) {
    Nodo* nuevo = new Nodo(x);
    if (estaVacia()) {
        frente = nuevo;           //el unico nodo es frente y fin a la vez
        fin = nuevo;
    } else {
        fin->siguiente = nuevo;   //el ultimo apunta al nuevo
        fin = nuevo;              //el nuevo pasa a ser el ultimo
    }
    cantidad++;
}

// dequeue: saca y devuelve el del frente; error si esta vacia
Comanda ColaEnlazada::dequeue() {
    if (estaVacia()) {
        throw std::runtime_error("Cola vacia: no hay nada que sacar");
    }
    Nodo* aux = frente;
    Comanda dato = aux->dato;     //copio el dato antes de borrar el nodo
    frente = frente->siguiente;
    if (frente == nullptr) {
        fin = nullptr;            //se vacio: fin tampoco puede quedar apuntando
    }
    delete aux;
    cantidad--;
    return dato;
}

//front: mira el frente sin sacarlo; Comanda vacia si no hay nada
Comanda ColaEnlazada::front() const {
    if (estaVacia()) {
        return Comanda();
    }
    return frente->dato;
}

//estaVacia: true si no hay nodos
bool ColaEnlazada::estaVacia() const {
    return frente == nullptr;
}

//tamano: cantidad de nodos
int ColaEnlazada::tamano() const {
    return cantidad;
}

//mostrar: imprime de frente a fin
void ColaEnlazada::mostrar() const {
    if (estaVacia()) {
        std::cout << "(cola vacia)\n";
        return;
    }
    Nodo* actual = frente;
    while (actual != nullptr) {
        std::cout << "[" << actual->dato.idOrden << " | "
                  << actual->dato.estacion << " | "
                  << actual->dato.idPlato << " x"
                  << actual->dato.cantidad << "] -> ";
        actual = actual->siguiente;
    }
    std::cout << "null\n";
}