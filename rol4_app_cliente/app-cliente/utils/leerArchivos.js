//separa un texto en registros: una linea por registro y columnas separadas con |
//y se salta las lineas vacias y la primera linea que empieza con # (los nombres de columnas)
export function leerRegistros(texto) {
  return texto
    .split('\n')
    .map((linea) => linea.trim())
    .filter((linea) => linea !== '' && !linea.startsWith('#'))
    .map((linea) => linea.split('|'));
}

//convierte el texto de menu.txt en una lista de platos
export function leerMenu(texto) {
  return leerRegistros(texto).map(([id, nombre, precio, estacion]) => ({
    id,
    nombre,
    precio: Number(precio),
    estacion,
  }));
}