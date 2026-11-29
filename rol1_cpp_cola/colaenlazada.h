//cola con nodos

#ifndef COLA_ENLAZADA_H
#define COLA_ENLAZADA_H

#include "Comanda.h"

class ColaEnlazada {
private:
    //Nodo: una cajita con un dato y una flecha al siguiente
    struct Nodo {
        Comanda dato;
        Nodo* siguiente;
        Nodo(const Comanda& d) : dato(d), siguiente(nullptr) {}
    };

    Nodo* frente;  //primer nodo (el que sale)
    Nodo* fin;     //ultimo nodo (donde se agrega)
    int cantidad;  //cuantos nodos hay

public:
    ColaEnlazada();                  //constructor: crea la cola vacia
    ~ColaEnlazada();                 //destructor: libera todos los nodos

    void enqueue(const Comanda& x);  //agrega un nodo al final de la cola
    Comanda dequeue();               //saca y devuelve el del frente; error si esta vacia
    Comanda front() const;           //mira el frente sin sacarlo; vacio si no hay nada
    bool estaVacia() const;          //true si no hay nodos
    int tamano() const;              //cantidad de nodos
    void mostrar() const;            //imprime de frente a fin
};

#endif