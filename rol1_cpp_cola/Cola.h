#ifndef COLA_H
#define COLA_H

#include "Comanda.h"

class Cola {
private:
    Comanda* datos;  //arreglo donde se guardan los elementos
    int capacidad;   //tamano maximo del arreglo
    int frente;      //indice del siguiente en salir
    int fin;         //indice donde entrara el proximo
    int cantidad;    //cuantos elementos hay ahora

public:
    Cola(int capacidad);             //constructor: reserva el arreglo e inicia los indices
    ~Cola();                         //destructor: libera el arreglo

    void enqueue(const Comanda& x);  //agrega al final; error si esta llena
    Comanda dequeue();               //saca el del frente; error si esta vacia
    Comanda front() const;           //mira el frente sin sacarlo; vacio si no hay nada
    bool estaVacia() const;          //true si no hay elementos
    bool estaLlena() const;          //true si se alcanzo la capacidad
    int tamano() const;              //cantidad de elementos actuales
    void mostrar() const;            //imprime la cola de frente a fin
};

#endif