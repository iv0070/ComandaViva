

#ifndef COMANDA_H
#define COMANDA_H

#include <string>

//una comanda es una parte de una orden que va a una estacion
struct Comanda {
    std::string idOrden;   //ejemplo: "O-001"
    std::string estacion;  //plancha, freidora o bebidas
    std::string idPlato;   //ejemplo: "P-001"
    int cantidad;
    long long llegada = 0; //segundo en que entro a la cocina

    //comanda vacia: es lo que devuelve front() si la cola esta vacia
    Comanda() : idOrden(""), estacion(""), idPlato(""), cantidad(0) {}

    Comanda(std::string o, std::string e, std::string p, int c)
        : idOrden(o), estacion(e), idPlato(p), cantidad(c) {}
};

#endif