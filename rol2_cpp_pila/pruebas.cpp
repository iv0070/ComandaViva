#include <iostream>
#include <string>
#include <stdexcept>
#include "PilaEstatica.h"
#include "PilaEnlazada.h"

using namespace std;

int pasadas = 0;
int fallidas = 0;

// compara esperado con obtenido y los muestra lado a lado
void verificar(const string& nombre, const string& esperado, const string& obtenido) {
    bool ok = (esperado == obtenido);
    if (ok) pasadas++; else fallidas++;
    cout << (ok ? "  [OK]    " : "  [FALLO] ") << nombre
         << " | esperado: " << esperado << " | obtenido: " << obtenido << "\n";
}

// convierte un bool a texto para poder compararlo
string aTexto(bool b) { return b ? "true" : "false"; }

// ejecuta una accion y devuelve "error" si lanza excepcion, o "sin error"
template <typename F>
string resultado(F accion) {
    try { accion(); } catch (const runtime_error&) { return "error"; }
    return "sin error";
}

void pruebasEstatica() {
    cout << "--- PilaEstatica ---\n";
    {
        PilaEstatica p(3);
        verificar("recien creada esta vacia", "true", aTexto(p.estaVacia()));
        verificar("tamano al inicio", "0", to_string(p.tamano()));
        verificar("capacidad configurable", "3", to_string(p.capacidad()));
        verificar("peek vacia devuelve vacio", "", p.peek());
        verificar("pop vacia", "error", resultado([&] { p.pop(); }));
        p.mostrar();
    }
    {
        PilaEstatica p(3);
        p.push("A"); p.push("B"); p.push("C");
        verificar("estaLlena con 3 de 3", "true", aTexto(p.estaLlena()));
        verificar("push con pila llena", "error", resultado([&] { p.push("D"); }));
        verificar("tamano tras push fallido", "3", to_string(p.tamano()));
        verificar("peek devuelve el tope", "C", p.peek());
        verificar("tamano tras peek", "3", to_string(p.tamano()));
        verificar("primer pop", "C", p.pop());
        verificar("segundo pop", "B", p.pop());
        verificar("tercer pop", "A", p.pop());
        verificar("vacia despues de sacar todo", "true", aTexto(p.estaVacia()));
        verificar("pop despues de vaciar", "error", resultado([&] { p.pop(); }));
        p.push("X");
        verificar("peek tras reutilizar", "X", p.peek());
        verificar("tamano tras reutilizar", "1", to_string(p.tamano()));
    }
    {
        PilaEstatica p(1);
        p.push("unica");
        verificar("capacidad 1: estaLlena", "true", aTexto(p.estaLlena()));
        verificar("capacidad 1: estaVacia", "false", aTexto(p.estaVacia()));
        verificar("capacidad 1: segundo push", "error", resultado([&] { p.push("otra"); }));
    }
    verificar("capacidad 0", "error", resultado([] { PilaEstatica p(0); }));
    verificar("capacidad negativa", "error", resultado([] { PilaEstatica p(-5); }));
    {
        PilaEstatica grande(100000);
        for (int i = 0; i < 100000; i++) grande.push("x");
        verificar("100000: estaLlena", "true", aTexto(grande.estaLlena()));
        verificar("100000: tamano", "100000", to_string(grande.tamano()));
    }
}

void pruebasEnlazada() {
    cout << "--- PilaEnlazada ---\n";
    {
        PilaEnlazada p;
        verificar("recien creada esta vacia", "true", aTexto(p.estaVacia()));
        verificar("tamano al inicio", "0", to_string(p.tamano()));
        verificar("peek vacia devuelve vacio", "", p.peek());
        verificar("pop vacia", "error", resultado([&] { p.pop(); }));
        p.mostrar();
    }
    {
        PilaEnlazada p;
        p.push("R-1"); p.push("R-2"); p.push("R-3");
        verificar("tamano tras 3 push", "3", to_string(p.tamano()));
        verificar("peek devuelve el tope", "R-3", p.peek());
        verificar("tamano tras peek", "3", to_string(p.tamano()));
        p.mostrar();
        verificar("primer pop", "R-3", p.pop());
        verificar("segundo pop", "R-2", p.pop());
        verificar("tercer pop", "R-1", p.pop());
        verificar("vacia despues de sacar todo", "true", aTexto(p.estaVacia()));
        verificar("pop despues de vaciar", "error", resultado([&] { p.pop(); }));
        p.push("nuevo");
        verificar("peek tras reutilizar", "nuevo", p.peek());
        verificar("tamano tras reutilizar", "1", to_string(p.tamano()));
    }
    {
        PilaEnlazada p;
        for (int i = 0; i < 100000; i++) p.push("x");
        verificar("100000 nodos: tamano", "100000", to_string(p.tamano()));
        int sacados = 0;
        while (!p.estaVacia()) { p.pop(); sacados++; }
        verificar("100000 nodos: sacados", "100000", to_string(sacados));
        verificar("100000 nodos: vacia al final", "true", aTexto(p.estaVacia()));
    }
    {
        // Al salir del bloque, el destructor libera los nodos que quedan
        PilaEnlazada p;
        for (int i = 0; i < 1000; i++) p.push("pendiente");
        verificar("nodos pendientes antes del destructor", "1000", to_string(p.tamano()));
    }
}

int main() {
    pruebasEstatica();
    pruebasEnlazada();
    cout << "\nResultado: " << pasadas << " pasadas, " << fallidas << " fallidas\n";
    return fallidas == 0 ? 0 : 1;
}