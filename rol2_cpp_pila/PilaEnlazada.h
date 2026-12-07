#pragma once
#include <iostream>
#include <string>
#include <stdexcept>

// Pila enlazada: el tope es la cabeza de la lista
class PilaEnlazada {
private:
    // Nodo: solo la pila lo conoce
    struct Nodo {
        std::string valor;
        Nodo* siguiente;
        Nodo(const std::string& v, Nodo* sig) : valor(v), siguiente(sig) {}
    };

    Nodo* cabeza;
    int cantidad;
public:
    PilaEnlazada() : cabeza(nullptr), cantidad(0) {}
    // Destructor: libera todos los nodos que queden
    ~PilaEnlazada() {
        while (cabeza != nullptr) {
            Nodo* aux = cabeza;
            cabeza = cabeza->siguiente;
            delete aux;
        }
    }
    PilaEnlazada(const PilaEnlazada&) = delete;
    PilaEnlazada& operator=(const PilaEnlazada&) = delete;

    // push: agrega un nodo nuevo al inicio
    void push(const std::string& elemento) {
        cabeza = new Nodo(elemento, cabeza);
        cantidad++;
    }
    // pop: elimina y devuelve el tope; lanza error si esta vacia
    std::string pop() {
        if (estaVacia()) throw std::runtime_error("Pila vacia: no hay nada que sacar");
        Nodo* aux = cabeza;
        std::string valor = aux->valor;
        cabeza = aux->siguiente;
        delete aux;
        cantidad--;
        return valor;
    }
    // peek: devuelve el tope sin sacarlo; valor vacio si no hay elementos
    std::string peek() const { return cabeza == nullptr ? "" : cabeza->valor; }
    // estaVacia: true si cabeza es nullptr
    bool estaVacia() const { return cabeza == nullptr; }
    // tamano: cantidad de nodos
    int tamano() const { return cantidad; }
    // mostrar: recorre del tope al fondo
    void mostrar() const {
        std::cout << "[PilaEnlazada] tope -> fondo (" << cantidad << ")\n";
        if (cabeza == nullptr) { std::cout << "  (vacia)\n"; return; }
        for (Nodo* a = cabeza; a != nullptr; a = a->siguiente)
            std::cout << "  " << a->valor << "\n";
    }
};