#pragma once
#include <string>
#include <stdexcept>

// Pila enlazada de recibos del dia
class PilaEnlazada {
private:
    // Nodo: solo la pila lo conoce
    struct Nodo {
        std::string valor;
        Nodo* siguiente;
        explicit Nodo(const std::string& v) : valor(v), siguiente(nullptr) {}
    };

    Nodo* cabeza;   // el tope de la pila
    int cantidad;
public:
    PilaEnlazada() : cabeza(nullptr), cantidad(0) {}
    ~PilaEnlazada();                       // libera los nodos (avance 2)
    PilaEnlazada(const PilaEnlazada&) = delete;
    PilaEnlazada& operator=(const PilaEnlazada&) = delete;

    // push: agrega al inicio de la lista
    void push(const std::string& /*elemento*/) {}
    // pop: elimina y devuelve el tope; lanza error si esta vacia
    std::string pop() {
        if (estaVacia()) throw std::runtime_error("Pila vacia: no hay nada que sacar");
        return "";  // TODO avance 2
    }
    // peek: devuelve el tope sin sacarlo; valor vacio si no hay elementos
    std::string peek() const { return ""; }
    // estaVacia: true si cabeza es nullptr
    bool estaVacia() const { return cabeza == nullptr; }
    // tamano: cantidad de nodos
    int tamano() const { return cantidad; }
    // mostrar: imprime los recibos del tope al fondo (cierre de caja)
    void mostrar() const {}
};

// Destructor vacio por ahora
inline PilaEnlazada::~PilaEnlazada() {}