#include <iostream>
#include <string>
#include <stdexcept>
#include "Cola.h"
#include "ColaEnlazada.h"

int total = 0;
int pasadas = 0;

//compara esperado con obtenido y los muestra lado a lado
void verificar(const std::string& caso, const std::string& esperado, const std::string& obtenido) {
    total++;
    bool ok = (esperado == obtenido);
    if (ok) pasadas++;
    std::cout << (ok ? "[OK]    " : "[FALLA] ")
              << caso << " | esperado: " << esperado
              << " | obtenido: " << obtenido << "\n";
}

//convierte un bool a texto para poder compararlo
std::string aTexto(bool b) {
    return b ? "true" : "false";
}

//intenta sacar un elemento: devuelve su idOrden o "error" si lanza excepcion
template <typename T>
std::string intentarDequeue(T& cola) {
    try {
        Comanda c = cola.dequeue();
        return c.idOrden;
    } catch (const std::runtime_error&) {
        return "error";
    }
}

//intenta agregar un elemento: devuelve "sin error" o "error"
template <typename T>
std::string intentarEnqueue(T& cola, const Comanda& c) {
    try {
        cola.enqueue(c);
        return "sin error";
    } catch (const std::runtime_error&) {
        return "error";
    }
}

//casos que aplican a las dos colas: vacia, un elemento, orden FIFO y sacar de mas
template <typename T>
void pruebasComunes(T& cola, const std::string& nombre) {
    std::cout << "\n=== " << nombre << " ===\n";
    Comanda a("O-001", "plancha", "P-001", 1);
    Comanda b("O-002", "freidora", "P-002", 1);
    Comanda c("O-003", "bebidas", "P-003", 1);

    std::cout << "-- cola vacia --\n";
    verificar("estaVacia", "true", aTexto(cola.estaVacia()));
    verificar("tamano", "0", std::to_string(cola.tamano()));
    verificar("front vacia devuelve vacio", "", cola.front().idOrden);
    verificar("dequeue vacia lanza error", "error", intentarDequeue(cola));

    std::cout << "-- un solo elemento --\n";
    cola.enqueue(a);
    verificar("tamano tras enqueue", "1", std::to_string(cola.tamano()));
    verificar("front", "O-001", cola.front().idOrden);
    verificar("dequeue del unico", "O-001", intentarDequeue(cola));
    verificar("estaVacia tras sacar el unico", "true", aTexto(cola.estaVacia()));
    cola.enqueue(b);   //reusar la cola despues de vaciarla
    verificar("enqueue tras vaciar, front", "O-002", cola.front().idOrden);
    verificar("dequeue", "O-002", intentarDequeue(cola));

    std::cout << "-- orden de llegada (FIFO) --\n";
    cola.enqueue(a);
    cola.enqueue(b);
    cola.enqueue(c);
    verificar("tamano con 3", "3", std::to_string(cola.tamano()));
    verificar("sale el primero", "O-001", intentarDequeue(cola));
    verificar("sale el segundo", "O-002", intentarDequeue(cola));
    verificar("sale el tercero", "O-003", intentarDequeue(cola));

    std::cout << "-- valor que no existe (sacar de mas) --\n";
    verificar("dequeue sin elementos", "error", intentarDequeue(cola));
    verificar("front sin elementos", "", cola.front().idOrden);
}

//casos solo de la cola con arreglo: llena y vuelta circular
void pruebaLlena() {
    std::cout << "\n=== Cola (arreglo): cola llena ===\n";
    Cola cola(3);
    Comanda a("O-001", "plancha", "P-001", 1);
    Comanda b("O-002", "freidora", "P-002", 1);
    Comanda c("O-003", "bebidas", "P-003", 1);
    Comanda d("O-004", "plancha", "P-001", 1);

    cola.enqueue(a);
    cola.enqueue(b);
    cola.enqueue(c);
    verificar("estaLlena con 3 de 3", "true", aTexto(cola.estaLlena()));
    verificar("enqueue con la cola llena", "error", intentarEnqueue(cola, d));
    verificar("tamano sigue en 3", "3", std::to_string(cola.tamano()));
    verificar("dequeue libera un espacio", "O-001", intentarDequeue(cola));
    verificar("estaLlena tras sacar uno", "false", aTexto(cola.estaLlena()));
    verificar("enqueue usa el hueco (circular)", "sin error", intentarEnqueue(cola, d));
    verificar("sale O-002", "O-002", intentarDequeue(cola));
    verificar("sale O-003", "O-003", intentarDequeue(cola));
    verificar("sale O-004 (dio la vuelta)", "O-004", intentarDequeue(cola));
}

int main() {
    ColaEnlazada enlazada;
    Cola arreglo(3);

    pruebasComunes(enlazada, "ColaEnlazada");
    pruebasComunes(arreglo, "Cola (arreglo)");
    pruebaLlena();

    std::cout << "\nResultado: " << pasadas << " de " << total << " pruebas correctas\n";
    return 0;
}