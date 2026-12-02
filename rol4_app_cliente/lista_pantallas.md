# App del cliente (Rol 4)

## Pantallas de la app cliente
1. Menú: lista de platos disponibles
2. Detalle: datos de un plato (nombre, precio, estación)
3. Mi pedido: lo que el cliente lleva pedido
4. Estado: cómo va su pedido
5. Historial: pedidos anteriores (con botón Repetir pedido)

## Avisos de la app
Los avisos se guardan en una ColaEnlazada y se leen en orden de llegada.

1. Recibido: la caja registró el pedido
2. En preparación: la cocina empezó a prepararlo
3. Listo para recoger: el pedido está completo

## Archivos que usa
- Lee `datos/menu.txt` (lo escribe el Rol 3)
- Lee `datos/comandas_listas.txt` (lo escribe el Rol 1)