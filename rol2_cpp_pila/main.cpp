#include <iostream>
#include <fstream>
#include <sstream>
#include <iomanip>
#include <string>
#include "PilaEstatica.h"
#include "PilaEnlazada.h"

using namespace std;

const int MAX_PLATOS = 100;

struct Plato {
    string id;
    string nombre;
    string estacion;
    double precio;
};

Plato menu[MAX_PLATOS];
int totalPlatos = 0;
string prefijo = "";            // "" desde la raiz del repo, "../" desde rol2_cpp_pila

// Orden en curso
int cantidades[MAX_PLATOS];
int descuento = 0;
string cliente;
int numOrden = 1;

PilaEnlazada pilaAcciones;      // historial de acciones (para deshacer)
PilaEnlazada pilaRehacer;       // acciones deshechas (para rehacer)
PilaEnlazada recibos;           // recibos del dia
PilaEstatica bandejas(5);       // bandejas limpias (capacidad 5)

// Divide una linea por el separador; devuelve cuantas partes encontro
int dividir(const string& linea, char sep, string partes[], int max) {
    int n = 0;
    string actual;
    for (char c : linea) {
        if (c == sep) {
            if (n < max) partes[n++] = actual;
            actual.clear();
        } else if (c != '\r') {
            actual += c;
        }
    }
    if (n < max) partes[n++] = actual;
    return n;
}

// Carga datos/ejemplo/menu.txt (id_plato|nombre|precio|estacion)
void cargarMenu() {
    ifstream probe("datos/ejemplo/ordenes.txt");
    prefijo = probe ? "" : "../";
    ifstream f(prefijo + "datos/ejemplo/menu.txt");
    string linea;
    while (f && getline(f, linea) && totalPlatos < MAX_PLATOS) {
        if (linea.empty() || linea[0] == '#') continue;
        string p[4];
        if (dividir(linea, '|', p, 4) < 4) continue;
        try {
            menu[totalPlatos] = {p[0], p[1], p[3], stod(p[2])};
            totalPlatos++;
        } catch (...) {
            // linea con precio invalido: se ignora
        }
    }
    if (totalPlatos == 0) {
        cout << "(No se encontro datos/ejemplo/menu.txt: se usa un menu de prueba)\n";
        menu[0] = {"P-001", "Hamburguesa", "plancha", 45.0};
        menu[1] = {"P-002", "Papas fritas", "freidora", 25.0};
        menu[2] = {"P-003", "Refresco", "bebidas", 15.0};
        totalPlatos = 3;
    }
}

int leerEntero(const string& mensaje) {
    cout << mensaje;
    string linea;
    if (!getline(cin, linea)) return -1;
    try { return stoi(linea); } catch (...) { return -1; }
}

double subtotal() {
    double s = 0;
    for (int i = 0; i < totalPlatos; i++) s += cantidades[i] * menu[i].precio;
    return s;
}

double totalFinal() { return subtotal() * (100 - descuento) / 100.0; }

void mostrarMenu() {
    cout << "\n--- Menu ---\n";
    for (int i = 0; i < totalPlatos; i++)
        cout << (i + 1) << ". " << menu[i].id << "  " << menu[i].nombre
             << "  L " << menu[i].precio << "  (" << menu[i].estacion << ")\n";
}

void mostrarOrden() {
    cout << "\n--- Orden de " << cliente << " ---\n";
    bool hay = false;
    for (int i = 0; i < totalPlatos; i++) {
        if (cantidades[i] > 0) {
            hay = true;
            cout << cantidades[i] << " x " << menu[i].nombre
                 << "  L " << cantidades[i] * menu[i].precio << "\n";
        }
    }
    if (!hay) cout << "(vacia)\n";
    cout << "Subtotal: L " << subtotal() << " | Descuento: " << descuento
         << "% | Total: L " << totalFinal() << "\n";
}

// Aplica una accion (sirve para hacer y para rehacer)
void aplicar(const string& accion) {
    string p[3];
    dividir(accion, '|', p, 3);
    if (p[0] == "AGREGAR") cantidades[stoi(p[1])] += stoi(p[2]);
    else if (p[0] == "QUITAR") cantidades[stoi(p[1])] -= stoi(p[2]);
    else if (p[0] == "DESCUENTO") descuento = stoi(p[1]);
}

// Revierte una accion (deshacer)
void revertir(const string& accion) {
    string p[3];
    dividir(accion, '|', p, 3);
    if (p[0] == "AGREGAR") cantidades[stoi(p[1])] -= stoi(p[2]);
    else if (p[0] == "QUITAR") cantidades[stoi(p[1])] += stoi(p[2]);
    else if (p[0] == "DESCUENTO") descuento = stoi(p[2]);
}

// Registra una accion nueva: la aplica, la guarda y borra el historial de rehacer
void registrar(const string& accion) {
    aplicar(accion);
    pilaAcciones.push(accion);
    while (!pilaRehacer.estaVacia()) pilaRehacer.pop();
}

void nuevaOrden() {
    for (int i = 0; i < MAX_PLATOS; i++) cantidades[i] = 0;
    descuento = 0;
    while (!pilaAcciones.estaVacia()) pilaAcciones.pop();
    while (!pilaRehacer.estaVacia()) pilaRehacer.pop();
    cout << "Nombre del cliente: ";
    getline(cin, cliente);
    for (char& c : cliente) if (c == '|') c = ' ';
    if (cliente.empty()) cliente = "Cliente";
}

void agregarProducto() {
    mostrarMenu();
    int n = leerEntero("Numero de plato: ");
    if (n < 1 || n > totalPlatos) { cout << "Plato invalido.\n"; return; }
    int c = leerEntero("Cantidad: ");
    if (c < 1) { cout << "Cantidad invalida.\n"; return; }
    registrar("AGREGAR|" + to_string(n - 1) + "|" + to_string(c));
    cout << "Producto agregado.\n";
}

void quitarProducto() {
    mostrarOrden();
    int n = leerEntero("Numero de plato a quitar: ");
    if (n < 1 || n > totalPlatos || cantidades[n - 1] < 1) {
        cout << "Ese plato no esta en la orden.\n";
        return;
    }
    int c = leerEntero("Cantidad a quitar: ");
    if (c < 1 || c > cantidades[n - 1]) { cout << "Cantidad invalida.\n"; return; }
    registrar("QUITAR|" + to_string(n - 1) + "|" + to_string(c));
    cout << "Producto quitado.\n";
}

void aplicarDescuento() {
    int d = leerEntero("Descuento en % (0-100): ");
    if (d < 0 || d > 100) { cout << "Descuento invalido.\n"; return; }
    registrar("DESCUENTO|" + to_string(d) + "|" + to_string(descuento));
    cout << "Descuento aplicado.\n";
}

void deshacer() {
    if (pilaAcciones.estaVacia()) { cout << "No hay acciones para deshacer.\n"; return; }
    string a = pilaAcciones.pop();
    revertir(a);
    pilaRehacer.push(a);
    cout << "Deshecho: " << a << "\n";
}

void rehacer() {
    if (pilaRehacer.estaVacia()) { cout << "No hay acciones para rehacer.\n"; return; }
    string a = pilaRehacer.pop();
    aplicar(a);
    pilaAcciones.push(a);
    cout << "Rehecho: " << a << "\n";
}

// Cobra y entrega; devuelve true si se completo
bool cobrar() {
    if (subtotal() <= 0) { cout << "La orden esta vacia.\n"; return false; }
    if (bandejas.estaVacia()) {
        cout << "Lavar bandejas: no hay bandejas limpias, no se puede entregar.\n";
        return false;
    }
    string bandeja = bandejas.pop();

    ostringstream id;
    id << "O-" << setfill('0') << setw(3) << numOrden;
    double total = totalFinal();

    ostringstream rec;
    rec << id.str() << "|" << cliente << "|" << fixed << setprecision(2) << total;
    recibos.push(rec.str());

    ofstream f(prefijo + "datos/ordenes.txt", ios::app);
    for (int i = 0; i < totalPlatos; i++) {
        if (cantidades[i] > 0)
            f << id.str() << "|" << cliente << "|" << menu[i].id << "|"
              << cantidades[i] << "|" << menu[i].estacion << "\n";
    }

    cout << "Orden " << id.str() << " cobrada: L " << total
         << ". Se entrega en " << bandeja << ".\n";
    numOrden++;
    return true;
}

void lavarBandeja() {
    if (bandejas.estaLlena()) { cout << "Ya estan todas las bandejas limpias.\n"; return; }
    bandejas.push("Bandeja-lavada-" + to_string(bandejas.tamano() + 1));
    cout << "Bandeja lavada. Limpias: " << bandejas.tamano() << "\n";
}

void cierreCaja() {
    if (recibos.estaVacia()) { cout << "No hay recibos del dia.\n"; return; }
    cout << "\n=== CIERRE DE CAJA ===\n";
    recibos.mostrar();
    double total = 0;
    int n = 0;
    while (!recibos.estaVacia()) {
        string r = recibos.pop();
        total += stod(r.substr(r.rfind('|') + 1));
        n++;
    }
    cout << "Recibos: " << n << " | Total del dia: L " << total << "\n";
}

int main() {
    cout << fixed << setprecision(2);
    cargarMenu();

    // Crea datos/ordenes.txt con su encabezado (se reinicia en cada ejecucion)
    ofstream salida(prefijo + "datos/ordenes.txt");
    if (salida) salida << "# id_orden|cliente|id_plato|cantidad|estacion\n";
    else cout << "Aviso: no se pudo crear datos/ordenes.txt\n";
    salida.close();

    bandejas.push("Bandeja-1");
    bandejas.push("Bandeja-2");

    cout << "=== ComandaViva - Caja ===\n";
    nuevaOrden();

    int opcion;
    do {
        cout << "\n[Cliente: " << cliente << " | Bandejas limpias: " << bandejas.tamano() << "]\n"
             << "1. Ver menu\n2. Agregar producto\n3. Quitar producto\n4. Aplicar descuento\n"
             << "5. Deshacer\n6. Rehacer\n7. Ver orden e historial\n8. Cobrar y entregar\n"
             << "9. Lavar bandeja\n10. Cierre de caja\n0. Salir\n";
        opcion = leerEntero("Opcion: ");
        if (cin.eof()) break;
        switch (opcion) {
            case 1: mostrarMenu(); break;
            case 2: agregarProducto(); break;
            case 3: quitarProducto(); break;
            case 4: aplicarDescuento(); break;
            case 5: deshacer(); break;
            case 6: rehacer(); break;
            case 7:
                mostrarOrden();
                cout << "\nHistorial de acciones:\n";
                pilaAcciones.mostrar();
                break;
            case 8: if (cobrar()) nuevaOrden(); break;
            case 9: lavarBandeja(); break;
            case 10: cierreCaja(); break;
            case 0: cout << "Hasta luego.\n"; break;
            default: cout << "Opcion invalida.\n";
        }
    } while (opcion != 0);
    return 0;
}