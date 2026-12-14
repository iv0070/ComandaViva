#include <iostream>
#include <fstream>
#include <iomanip>
#include <chrono>
#include <string>
#include "PilaEstatica.h"
#include "PilaEnlazada.h"
#include <cstdlib>

using namespace std;
using reloj = chrono::steady_clock;

struct Medicion {
    double nsPush;    // nanosegundos por cada push
    double nsPop;     // nanosegundos por cada pop
    double usPasada;  // microsegundos de una pasada completa (n push + n pop)
};

// Hace n push y n pop, repetido reps veces, y promedia
template <typename P>
Medicion medir(P& pila, int n, int reps) {
    long long nsPush = 0, nsPop = 0;
    size_t guardia = 0;
    for (int r = 0; r < reps; r++) {
        auto t0 = reloj::now();
       for (int i = 0; i < n; i++) pila.push("O-" + to_string(i) + "|cliente|P-001|1|plancha");
        auto t1 = reloj::now();
        for (int i = 0; i < n; i++) guardia += pila.pop().size();
        auto t2 = reloj::now();
        nsPush += chrono::duration_cast<chrono::nanoseconds>(t1 - t0).count();
        nsPop  += chrono::duration_cast<chrono::nanoseconds>(t2 - t1).count();
    }
    volatile size_t evitaOptimizar = guardia;
    (void)evitaOptimizar;
    Medicion m;
    m.nsPush = (double)nsPush / ((double)reps * n);
    m.nsPop = (double)nsPop / ((double)reps * n);
    m.usPasada = (double)(nsPush + nsPop) / reps / 1000.0;
    return m;
}

int main() {
    const int tamanos[3] = {1000, 100000, 1000000};
    ofstream csv("experimento.csv");
    csv << "estructura,n,ns_por_push,ns_por_pop,us_pasada_completa\n";

    cout << fixed << setprecision(1);
    cout << left << setw(14) << "Estructura" << right << setw(10) << "n"
         << setw(14) << "ns/push" << setw(14) << "ns/pop"
         << setw(20) << "us n push + n pop" << "\n";

    for (int n : tamanos) {
        int reps = 3000000 / n;        // misma cantidad total de operaciones
        if (reps < 3) reps = 3;

        PilaEstatica est(n);
        Medicion a = medir(est, n, reps);
        PilaEnlazada enl;
        Medicion b = medir(enl, n, reps);

        cout << left << setw(14) << "PilaEstatica" << right << setw(10) << n
             << setw(14) << a.nsPush << setw(14) << a.nsPop << setw(20) << a.usPasada << "\n";
        cout << left << setw(14) << "PilaEnlazada" << right << setw(10) << n
             << setw(14) << b.nsPush << setw(14) << b.nsPop << setw(20) << b.usPasada << "\n";

        csv << "PilaEstatica," << n << "," << a.nsPush << "," << a.nsPop << "," << a.usPasada << "\n";
        csv << "PilaEnlazada," << n << "," << b.nsPush << "," << b.nsPop << "," << b.usPasada << "\n";
    }
    cout << "\nDatos guardados en experimento.csv\n";
    csv.close();
    system("python graficar.py");
    return 0;
}