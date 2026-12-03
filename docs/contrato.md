# Contrato del equipo: ComandaViva (Proyecto 3)

## 1. Roles

| Rol | Módulo | Integrante |
|---|---|---|
| Rol 1 | Cocina (C++, consola) | (Ivanna) |
| Rol 2 | Caja y punto de venta (C++, consola) | (Roy) |
| Rol 3 | Menú del día (React Native, app del negocio) | (Gerson) |
| Rol 4 | App del cliente (React Native) | (Ashly) |

## 2. Los TDA

Reglas comunes: atributos privados (`private` en C++, `#` en JavaScript). Sin librerías prohibidas. Los nombres de operaciones son exactos y sin tilde (`tamano`, no `tamaño`).

Errores: en C++ se lanza `std::runtime_error`; en JavaScript, `throw new Error(...)`. "Valor vacío" es `Comanda()` o `""` en C++ y `null` en JavaScript.

### Cola (Rol 1 en C++, Rol 4 en JavaScript)
- Guarda: `Comanda` (Rol 1) / avisos (Rol 4).
- Implementaciones: `Cola` (arreglo con `frente` y `fin`, solo Rol 1) y `ColaEnlazada` (nodos).
- Operaciones: `enqueue(x)`, `dequeue()`, `front()`, `estaVacia()`, `tamano()`, `mostrar()`.
- Casos límite: `dequeue` vacía lanza error; `front` vacía devuelve valor vacío; `enqueue` con la cola de arreglo llena lanza error.

### Pila (Rol 2 en C++, Rol 4 en JavaScript)
- Guarda: texto (Rol 2: acciones, bandejas y recibos) / pantallas (Rol 4).
- Implementaciones: `PilaEstatica` (arreglo con capacidad, solo Rol 2) y `PilaEnlazada` (nodos).
- Operaciones: `push(x)`, `pop()`, `peek()`, `estaVacia()`, `tamano()`, `mostrar()`. La estática agrega `estaLlena()` y `capacidad()`.
- Casos límite: `pop` vacía lanza error; `peek` vacía devuelve valor vacío; `push` con la estática llena lanza error.

### Lista enlazada (Rol 3, JavaScript)
- Guarda: platos con la forma `{ id, nombre, precio, estacion }`.
- Atributos: `cabeza` y `cola`.
- Operaciones: `agregarAlInicio(x)`, `agregarAlFinal(x)`, `insertarDespuesDe(ref, x)`, `buscar(x)`, `eliminar(x)`, `tamano()`, `estaVacia()`, `mostrar()`.
- Recursivos: `contarRecursivo()`, `mostrarAlReves()`. Extra del rol: `sumaRecursivaPrecios()`.
- Casos límite: `insertarDespuesDe` y `eliminar` con un valor que no existe devuelven `false`. Al eliminar el primero o el último, cabeza y cola quedan correctas.

## 3. Los archivos

Formato común: un registro por línea, columnas separadas por `|`, y la primera línea empieza con `#` con los nombres de las columnas. Las estaciones se escriben siempre en minúsculas y sin tildes: `plancha`, `freidora`, `bebidas`.

### datos/menu.txt
| Columnas | `# id_plato\|nombre\|precio\|estacion` |
|---|---|
| Escribe | Rol 3 |
| Lee | Rol 2 (precios) y Rol 4 (menú) |

### datos/ordenes.txt
| Columnas | `# id_orden\|cliente\|id_plato\|cantidad\|estacion` |
|---|---|
| Escribe | Rol 2 |
| Lee | Rol 1 |

Una orden con varios platos ocupa varias líneas con el mismo `id_orden`.

### datos/comandas_listas.txt
| Columnas | `# id_orden\|estacion\|hora_lista` |
|---|---|
| Escribe | Rol 1 |
| Lee | Rol 4 |

Una orden está completa cuando todas sus líneas de `ordenes.txt` aparecen aquí. Ese es el momento del aviso "Listo para recoger".

### Avisos de la app del cliente
- "Listo para recoger" se dispara con `comandas_listas.txt`.
- "Recibido" y "En preparación" los genera la propia app al hacer el pedido (simulados).

## 4. Datos de ejemplo
Cada integrante deja su archivo de ejemplo (mínimo 8 registros) en `datos/ejemplo/`: `menu.txt`, `ordenes.txt` y `comandas_listas.txt`.

## 5. Registro de cambios
Después del Avance 1, todo cambio de nombre se avisa al equipo y se anota aquí con fecha.

| Fecha | Cambio | Quién |
|---|---|---|
| | | |