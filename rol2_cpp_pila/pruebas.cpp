#include <iostream>
#include <string>
#include <stdexcept>
#include "PilaEstatica.h"
#include "PilaEnlazada.h"

using namespace std;

int pasadas = 0;
int fallidas = 0;

void verificar(bool condicion, const string& nombre) {
    if (condicion) { pasadas++; cout << "  [OK]    " << nombre << "\n"; }
    else           { fallidas++; cout << "  [FALLO] " << nombre << "\n"; }
}

template <typename F>
bool lanzaError(F accion) {
    try { accion(); } catch (const runtime_error&) { return true; }
    return false;
}

void pruebasEstatica() {
    cout << "--- PilaEstatica ---\n";
    {
        PilaEstatica p(3);
        verificar(p.estaVacia(), "recien creada esta vacia");
        verificar(p.tamano() == 0, "tamano 0 al inicio");
        verificar(p.capacidad() == 3, "capacidad configurable (3)");
        verificar(p.peek() == "", "peek vacia devuelve valor vacio");
        verificar(lanzaError([&] { p.pop(); }), "pop vacia lanza error");
        p.mostrar();
    }
    {
        PilaEstatica p(3);
        p.push("A"); p.push("B"); p.push("C");
        verificar(p.estaLlena(), "estaLlena con 3 de 3");
        verificar(lanzaError([&] { p.push("D"); }), "push con pila llena lanza error");
        verificar(p.tamano() == 3, "el push fallido no cambia el tamano");
        verificar(p.peek() == "C", "peek devuelve el tope sin sacarlo");
        verificar(p.tamano() == 3, "peek no modifica el tamano");
        verificar(p.pop() == "C" && p.pop() == "B" && p.pop() == "A", "orden LIFO: C, B, A");
        verificar(p.estaVacia(), "vacia despues de sacar todo");
        verificar(lanzaError([&] { p.pop(); }), "pop despues de vaciar lanza error");
        p.push("X");
        verificar(p.peek() == "X" && p.tamano() == 1, "se reutiliza despues de vaciarse");
    }
    {
        PilaEstatica p(1);
        p.push("unica");
        verificar(p.estaLlena() && !p.estaVacia(), "capacidad 1: llena y no vacia");
        verificar(lanzaError([&] { p.push("otra"); }), "capacidad 1: segundo push lanza error");
    }
    verificar(lanzaError([] { PilaEstatica p(0); }), "capacidad 0 lanza error");
    verificar(lanzaError([] { PilaEstatica p(-5); }), "capacidad negativa lanza error");
    {
        PilaEstatica grande(100000);
        for (int i = 0; i < 100000; i++) grande.push("x");
        verificar(grande.estaLlena() && grande.tamano() == 100000, "100000 elementos");
    }
}

void pruebasEnlazada() {
    cout << "--- PilaEnlazada ---\n";
    {
        PilaEnlazada p;
        verificar(p.estaVacia(), "recien creada esta vacia");
        verificar(p.tamano() == 0, "tamano 0 al inicio");
        verificar(p.peek() == "", "peek vacia devuelve valor vacio");
        verificar(lanzaError([&] { p.pop(); }), "pop vacia lanza error");
        p.mostrar();
    }
    {
        PilaEnlazada p;
        p.push("R-1"); p.push("R-2"); p.push("R-3");
        verificar(p.tamano() == 3, "tamano 3 despues de 3 push");
        verificar(p.peek() == "R-3" && p.tamano() == 3, "peek no saca");
        p.mostrar();
        verificar(p.pop() == "R-3" && p.pop() == "R-2" && p.pop() == "R-1", "orden LIFO");
        verificar(p.estaVacia(), "vacia despues de sacar todo");
        verificar(lanzaError([&] { p.pop(); }), "pop despues de vaciar lanza error");
        p.push("nuevo");
        verificar(p.peek() == "nuevo" && p.tamano() == 1, "se reutiliza despues de vaciarse");
    }
    {
        PilaEnlazada p;
        for (int i = 0; i < 100000; i++) p.push("x");
        verificar(p.tamano() == 100000, "100000 nodos");
        int sacados = 0;
        while (!p.estaVacia()) { p.pop(); sacados++; }
        verificar(sacados == 100000 && p.estaVacia(), "se sacan los 100000 nodos");
    }
    {
        // El destructor debe liberar los nodos que quedan (sin errores al salir del bloque)
        PilaEnlazada p;
        for (int i = 0; i < 1000; i++) p.push("pendiente");
        verificar(p.tamano() == 1000, "pila con nodos pendientes antes del destructor");
    }
    verificar(true, "destructor ejecutado sin fallar");
}

int main() {
    pruebasEstatica();
    pruebasEnlazada();
    cout << "\nResultado: " << pasadas << " pasadas, " << fallidas << " fallidas\n";
    return fallidas == 0 ? 0 : 1;
}