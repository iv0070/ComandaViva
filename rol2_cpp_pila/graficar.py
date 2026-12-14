import csv
import matplotlib.pyplot as plt

datos = {}
with open("experimento.csv", newline="") as f:
    for fila in csv.DictReader(f):
        est = fila["estructura"]
        datos.setdefault(est, {"n": [], "push": [], "pop": [], "total": []})
        datos[est]["n"].append(int(fila["n"]))
        datos[est]["push"].append(float(fila["ns_por_push"]))
        datos[est]["pop"].append(float(fila["ns_por_pop"]))
        datos[est]["total"].append(float(fila["us_pasada_completa"]))

colores = {"PilaEstatica": "#257de0", "PilaEnlazada": "#f47230"}
fig, (a, b) = plt.subplots(1, 2, figsize=(12, 5))

for nombre, d in datos.items():
    a.plot(d["n"], d["push"], "-o", color=colores[nombre], label=nombre + " push")
    a.plot(d["n"], d["pop"], "--o", color=colores[nombre], alpha=0.6, label=nombre + " pop")
    b.loglog(d["n"], d["total"], "-o", color=colores[nombre], label=nombre)

a.set_xscale("log")
a.set_ylim(bottom=0)
a.set_title("Una operación: casi plano = O(1)")
a.set_xlabel("n")
a.set_ylabel("Nanosegundos por operación")
b.set_title("n operaciones: línea recta = O(n)")
b.set_xlabel("n")
b.set_ylabel("Microsegundos de n push + n pop")
for ax in (a, b):
    ax.grid(True, alpha=0.3)
    ax.legend()

fig.tight_layout()
fig.savefig("grafica_bigO.png", dpi=200)
print("Gráfica guardada en grafica_bigO.png")
plt.show()