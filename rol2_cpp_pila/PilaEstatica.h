#pragma once
#include <iostream>
#include <string>
#include <stdexcept>

// Pila estatica de bandejas limpias: arreglo dinamico de capacidad configurable
class PilaEstatica {
private:
    std::string* datos;   // arreglo creado con new[]
    int cap;              // capacidad maxima
    int tope;             // indice del ultimo elemento (-1 si esta vacia)
public:
    // Constructor: recibe la capacidad y reserva el arreglo
    explicit PilaEstatica(int capacidad = 50)
        : datos(nullptr), cap(capacidad), tope(-1) {
        if (capacidad <= 0) throw std::runtime_error("Capacidad invalida");
        datos = new std::string[capacidad];
    }
    // Destructor: libera el arreglo con delete[]
    ~PilaEstatica() { delete[] datos; }
    PilaEstatica(const PilaEstatica&) = delete;
    PilaEstatica& operator=(const PilaEstatica&) = delete;

    // push: agrega al tope; lanza error si la pila esta llena
    void push(const std::string& elemento) {
        if (estaLlena()) throw std::runtime_error("Pila llena: no se puede agregar");
        datos[++tope] = elemento;
    }
    // pop: saca y devuelve el tope; lanza error si esta vacia
    std::string pop() {
        if (estaVacia()) throw std::runtime_error("Pila vacia: no hay nada que sacar");
        return datos[tope--];
    }
    // peek: devuelve el tope sin sacarlo; valor vacio si no hay elementos
    std::string peek() const { return estaVacia() ? "" : datos[tope]; }
    // estaVacia: true si no hay elementos
    bool estaVacia() const { return tope == -1; }
    // estaLlena: true si se alcanzo la capacidad
    bool estaLlena() const { return tope == cap - 1; }
    // tamano: cantidad de elementos guardados
    int tamano() const { return tope + 1; }
    // capacidad: maximo de elementos que cabe
    int capacidad() const { return cap; }
    // mostrar: imprime la pila del tope al fondo
    void mostrar() const {
        std::cout << "[PilaEstatica] tope -> fondo (" << tamano() << "/" << cap << ")\n";
        if (estaVacia()) { std::cout << "  (vacia)\n"; return; }
        for (int i = tope; i >= 0; i--) std::cout << "  " << datos[i] << "\n";
    }
};