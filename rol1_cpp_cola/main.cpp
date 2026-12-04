#include <iostream>
#include <fstream>
#include <sstream>
#include <string>
#include <vector>
#include <stdexcept>
#include "ColaEnlazada.h"

//agrupa las tres colas de la cocina, una por estacion
struct Cocina {
    ColaEnlazada plancha;
    ColaEnlazada freidora;
    ColaEnlazada bebidas;

    //devuelve la cola de la estacion pedida, o nullptr si no existe
    ColaEnlazada* buscar(const std::string& estacion) {
        if (estacion == "plancha") return &plancha;
        if (estacion == "freidora") return &freidora;
        if (estacion == "bebidas") return &bebidas;
        return nullptr;
    }
};

//separa una linea en partes usando un caracter como separador
std::vector<std::string> separar(const std::string& linea, char sep) {
    std::vector<std::string> partes;
    std::string parte;
    std::stringstream ss(linea);
    while (std::getline(ss, parte, sep)) {
        partes.push_back(parte);
    }
    return partes;
}

//lee ordenes.txt y reparte cada comanda en la cola de su estacion
int cargarOrdenes(Cocina& cocina, const std::string& ruta) {
    std::ifstream archivo(ruta);
    if (!archivo.is_open()) {
        std::cout << "No se pudo abrir: " << ruta << "\n";
        return 0;
    }

    int cargadas = 0;
    std::string linea;
    while (std::getline(archivo, linea)) {
        //quito el salto de linea de Windows si viene pegado
        if (!linea.empty() && linea.back() == '\r') linea.pop_back();
        //salto el encabezado (empieza con #) y las lineas vacias
        if (linea.empty() || linea[0] == '#') continue;

        //columnas: id_orden|cliente|id_plato|cantidad|estacion
        std::vector<std::string> c = separar(linea, '|');
        if (c.size() < 5) {
            std::cout << "Linea ignorada (faltan columnas): " << linea << "\n";
            continue;
        }

        ColaEnlazada* cola = cocina.buscar(c[4]);
        if (cola == nullptr) {
            std::cout << "Estacion desconocida '" << c[4] << "' en: " << linea << "\n";
            continue;
        }

        try {
            cola->enqueue(Comanda(c[0], c[4], c[2], std::stoi(c[3])));
            cargadas++;
        } catch (const std::exception&) {
            std::cout << "Cantidad invalida en: " << linea << "\n";
        }
    }
    return cargadas;
}

//muestra el contenido de las tres colas
void verColas(Cocina& cocina) {
    std::cout << "\nPlancha (" << cocina.plancha.tamano() << "): ";
    cocina.plancha.mostrar();
    std::cout << "Freidora (" << cocina.freidora.tamano() << "): ";
    cocina.freidora.mostrar();
    std::cout << "Bebidas (" << cocina.bebidas.tamano() << "): ";
    cocina.bebidas.mostrar();
}

//saca la siguiente comanda de la estacion elegida
void tomarSiguiente(Cocina& cocina) {
    std::cout << "Estacion (1 plancha, 2 freidora, 3 bebidas): ";
    int op;
    std::cin >> op;

    ColaEnlazada* cola = nullptr;
    if (op == 1) cola = &cocina.plancha;
    else if (op == 2) cola = &cocina.freidora;
    else if (op == 3) cola = &cocina.bebidas;

    if (cola == nullptr) {
        std::cout << "Opcion invalida\n";
        return;
    }

    try {
        Comanda c = cola->dequeue();
        std::cout << "Lista: " << c.idOrden << " | " << c.estacion
                  << " | " << c.idPlato << " x" << c.cantidad << "\n";
    } catch (const std::runtime_error& e) {
        std::cout << "Esa estacion no tiene comandas: " << e.what() << "\n";
    }
}

int main() {
    Cocina cocina;
    const std::string ruta = "../datos/ejemplo/ordenes.txt";
    int opcion = 0;

    do {
        std::cout << "\n=== COCINA ComandaViva ===\n"
                  << "1. Cargar ordenes\n"
                  << "2. Ver colas\n"
                  << "3. Tomar siguiente comanda\n"
                  << "4. Salir\n"
                  << "Opcion: ";
        if (!(std::cin >> opcion)) break;

        if (opcion == 1) {
            int n = cargarOrdenes(cocina, ruta);
            std::cout << n << " comandas cargadas\n";
        } else if (opcion == 2) {
            verColas(cocina);
        } else if (opcion == 3) {
            tomarSiguiente(cocina);
        } else if (opcion != 4) {
            std::cout << "Opcion invalida\n";
        }
    } while (opcion != 4);

    return 0;
}