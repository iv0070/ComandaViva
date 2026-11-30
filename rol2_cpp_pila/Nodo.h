#pragma once
#include <string>

// Nodo: guarda un valor y el enlace al siguiente
struct Nodo {
    std::string valor;
    Nodo* siguiente;
    Nodo(const std::string& v) : valor(v), siguiente(nullptr) {}
};