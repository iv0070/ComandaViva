#pragma once
#include <string>
#include "Nodo.h"

class PilaEnlazada {
private:
    Nodo* cabeza;   // el tope de la pila
    int cantidad;
public:
    PilaEnlazada() : cabeza(nullptr), cantidad(0) {}
    ~PilaEnlazada();  // firma del destructor (libera nodos)

    // push: agrega al inicio de la lista
    void push(const std::string& elemento) {}

    // pop: elimina el tope y lo devuelve
    bool pop(std::string& salida) { return false; }

    // peek: ve el tope sin sacarlo
    std::string peek() const { return ""; }
    
    // estaVacia: true si cabeza es nullptr
    bool estaVacia() const { return true; }

    // estaLlena: siempre false (no hay límite)
    bool estaLlena() const { return false; }

    // tamano: cantidad de nodos
    int tamano() const { return 0; }
    
    // recorrer: muestra los recibos del tope al fondo (cierre de caja)
    void recorrer() const {}
};

// El destructor se define vacío por ahora (en el avance 2 libera los nodos)
inline PilaEnlazada::~PilaEnlazada() {}