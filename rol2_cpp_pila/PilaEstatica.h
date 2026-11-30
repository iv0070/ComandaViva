#pragma once
#include <string>

class PilaEstatica {
private:
    static const int CAPACIDAD = 50;
    std::string datos[CAPACIDAD];
    int tope;
public:
    PilaEstatica() : tope(-1) {}
    ~PilaEstatica() {}   // destructor

    // push: agrega un elemento al tope (falla si está llena)
    bool push(const std::string& elemento) { return false; }

    // pop: saca el tope (falla si está vacía)

    bool pop(std::string& salida) { return false; }
    // peek: devuelve el tope sin sacarlo

    std::string peek() const { return ""; }
    // estaVacia: true si no hay bandejas limpias

    bool estaVacia() const { return true; }
    // estaLlena: true si se llegó a la capacidad

    bool estaLlena() const { return false; }
    // tamano: cantidad de elementos

    int tamano() const { return 0; }
};