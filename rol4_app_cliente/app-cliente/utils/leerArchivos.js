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

//convierte el texto de comandas_listas.txt en una lista de partes ya listas
//cada parte dice que una estacion termino su trabajo de una orden
export function leerComandasListas(texto) {
  return leerRegistros(texto).map(([idOrden, estacion, horaLista]) => ({
    idOrden,
    estacion,
    horaLista,
  }));
}

//dice si una orden ya esta lista para recoger
//esta lista cuando todas las estaciones que necesita ya salieron en el archivo
export function ordenLista(idOrden, estacionesNecesarias, comandas) {
  //si no necesita ninguna estacion no hay nada que esperar pero tampoco esta lista
  if (estacionesNecesarias.length === 0) return false;
  //me quedo solo con las partes de esta orden
  const partes = comandas.filter((c) => c.idOrden === idOrden);
  //every revisa que cada estacion necesaria tenga su parte lista
  return estacionesNecesarias.every((est) => partes.some((c) => c.estacion === est));
}