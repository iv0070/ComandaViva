#include <iostream>
#include <fstream>
#include <sstream>
#include <string>
#include <vector>
#include <ctime>
#include "ColaEnlazada.h"

//una orden y cuantas de sus comandas faltan por salir
struct Orden { std::string id, cliente; int pendientes; };

//una estacion de la cocina con su cola y sus datos para el promedio
struct Estacion {
    std::string nombre;
    ColaEnlazada cola;
    int atendidas = 0;       //comandas que ya salieron
    long long segundos = 0;  //suma de lo que esperaron
};

Estacion est[3];             //plancha, freidora y bebidas
std::vector<Orden> ordenes;  //todas las ordenes cargadas

//devuelve la posicion de la orden en el vector, o -1 si no existe
int buscarOrden(const std::string& id) {
    for (size_t i = 0; i < ordenes.size(); i++)
        if (ordenes[i].id == id) return i;
    return -1;
}

//lee ordenes.txt y manda cada comanda a la cola de su estacion
void cargar() {
    std::ifstream archivo("../datos/ejemplo/ordenes.txt");
    if (!archivo) { std::cout << "No se pudo abrir ordenes.txt\n"; return; }
    int previas = ordenes.size(), n = 0;
    std::string linea;
    while (std::getline(archivo, linea)) {
        //quito el salto de Windows y salto el encabezado
        if (!linea.empty() && linea.back() == '\r') linea.pop_back();
        if (linea.empty() || linea[0] == '#') continue;

        //id_orden|cliente|id_plato|cantidad|estacion
        std::stringstream ss(linea);
        std::string c[5];
        int k = 0;
        while (k < 5 && std::getline(ss, c[k], '|')) k++;

        //busco a que estacion pertenece
        int e = 0;
        while (e < 3 && est[e].nombre != c[4]) e++;
        if (k < 5 || e == 3) { std::cout << "Ignorada: " << linea << "\n"; continue; }

        int i = buscarOrden(c[0]);
        if (i >= 0 && i < previas) continue;  //ya se habia cargado antes

        try {
            Comanda nueva(c[0], c[4], c[2], std::stoi(c[3]));
            nueva.llegada = std::time(nullptr);  //guardo la hora de entrada
            est[e].cola.enqueue(nueva);
        } catch (const std::exception&) {
            std::cout << "Cantidad invalida: " << linea << "\n";
            continue;
        }
        //orden nueva empieza con 1 pendiente, si ya existe le sumo otra
        if (i < 0) ordenes.push_back({c[0], c[1], 1});
        else ordenes[i].pendientes++;
        n++;
    }
    std::cout << n << " comandas cargadas\n";
}

//agrega la comanda que salio y reescribe comandas_listas.txt
void escribirListas(const Comanda& c) {
    static std::string lineas;  //recuerda las lineas anteriores
    char hora[6];
    std::time_t ahora = std::time(nullptr);
    std::strftime(hora, sizeof(hora), "%H:%M", std::localtime(&ahora));
    lineas += c.idOrden + "|" + c.estacion + "|" + hora + "\n";

    std::ofstream salida("../datos/comandas_listas.txt");
    if (!salida) { std::cout << "No se pudo escribir el archivo\n"; return; }
    salida << "# id_orden|estacion|hora_lista\n" << lineas;
}

//saca la siguiente comanda de una estacion y revisa si la orden quedo completa
void tomar() {
    std::cout << "Estacion (1 plancha, 2 freidora, 3 bebidas): ";
    int op = 0;
    std::cin >> op;
    if (op < 1 || op > 3) { std::cout << "Opcion invalida\n"; return; }
    Estacion& e = est[op - 1];
    if (e.cola.estaVacia()) { std::cout << "No hay comandas\n"; return; }

    Comanda c = e.cola.dequeue();
    e.atendidas++;
    e.segundos += std::time(nullptr) - c.llegada;
    std::cout << "Lista: " << c.idOrden << " " << c.idPlato << " x" << c.cantidad << "\n";

    escribirListas(c);  //cada comanda que sale se anota

    //resto un pendiente, si llega a 0 la orden esta completa
    int i = buscarOrden(c.idOrden);
    if (--ordenes[i].pendientes == 0) {
        std::cout << "ORDEN COMPLETA: " << c.idOrden << "\n";
    }
}

//muestra el promedio por estacion y la comanda mas antigua en espera
void reporte() {
    Comanda vieja;
    for (Estacion& e : est) {
        std::cout << e.nombre << ": " << e.cola.tamano() << " en espera, promedio "
                  << (e.atendidas ? e.segundos / e.atendidas : 0) << " s\n";
        //la mas antigua de cada cola siempre esta al frente
        Comanda f = e.cola.front();
        if (!e.cola.estaVacia() && (vieja.idOrden.empty() || f.llegada < vieja.llegada))
            vieja = f;
    }
    if (vieja.idOrden.empty()) std::cout << "Nada en espera\n";
    else std::cout << "Mas antigua: " << vieja.idOrden << " (" << vieja.estacion << ")\n";
}

//pone nombre a las estaciones y muestra el menu hasta que se elija salir
int main() {
    est[0].nombre = "plancha";
    est[1].nombre = "freidora";
    est[2].nombre = "bebidas";
    int op = 0;
    do {
        std::cout << "\n1. Cargar  2. Ver colas  3. Tomar  4. Reporte  5. Salir: ";
        if (!(std::cin >> op)) break;
        if (op == 1) cargar();
        else if (op == 2)
            for (Estacion& e : est) { std::cout << e.nombre << ": "; e.cola.mostrar(); }
        else if (op == 3) tomar();
        else if (op == 4) reporte();
    } while (op != 5);
}