#ifndef COLA_H
#define COLA_H

#include "Comanda.h"

class Cola {
private:
    Comanda* datos;  //arreglo donde se guardan los elementos
    int capacidad;   //tamaño máximo del arreglo
    int frente;      //indice del siguiente en salir
    int fin;         //indice donde entrará el próximo

public:
    Cola(int capacidad);             //constructor: reserva el arreglo e inicia los índices
    ~Cola();                         //destructor: libera el arreglo

    void enqueue(const Comanda& x);  //agrega al final; error si está llena
    Comanda dequeue();               //saca el del frente; error si está vacía
    Comanda front() const;           //mira el frente sin sacarlo; vacío si no hay nada
    bool estaVacia() const;          //true si no hay elementos
    int tamano() const;              //cantidad de elementos actuales
    void mostrar() const;            //imprime la cola de frente a fin
};

#endif