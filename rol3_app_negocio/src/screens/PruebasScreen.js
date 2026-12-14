import { ScrollView, View, Text, StyleSheet } from 'react-native';
import ListaEnlazada from '../models/ListaEnlazada';
import { colores } from '../styles/theme';

function ejecutarPruebas() {
  const resultados = [];

  // --- Caso: lista vacía ---
  const vacia = new ListaEnlazada();
  resultados.push({ descripcion: 'Lista vacía → estaVacia()', esperado: true, obtenido: vacia.estaVacia() });
  resultados.push({ descripcion: 'Lista vacía → tamano()', esperado: 0, obtenido: vacia.tamano() });
  resultados.push({ descripcion: 'Lista vacía → buscar("x")', esperado: null, obtenido: vacia.buscar('x') });
  resultados.push({ descripcion: 'Lista vacía → eliminar("x")', esperado: false, obtenido: vacia.eliminar('x') });
  resultados.push({ descripcion: 'Lista vacía → mostrar()', esperado: '[]', obtenido: JSON.stringify(vacia.mostrar()) });
  resultados.push({ descripcion: 'Lista vacía → mostrarAlReves()', esperado: '[]', obtenido: JSON.stringify(vacia.mostrarAlReves()) });

  // --- Caso: un solo elemento ---
  const unElemento = new ListaEnlazada();
  unElemento.agregarAlFinal({ id: 'P-001', nombre: 'Baleada sencilla', precio: 35, estacion: 'plancha' });
  resultados.push({ descripcion: 'Un elemento → tamano()', esperado: 1, obtenido: unElemento.tamano() });
  resultados.push({ descripcion: 'Un elemento → estaVacia()', esperado: false, obtenido: unElemento.estaVacia() });
  const eliminoUnico = unElemento.eliminar('Baleada sencilla');
  resultados.push({ descripcion: 'Eliminar el único elemento devuelve true', esperado: true, obtenido: eliminoUnico });
  resultados.push({ descripcion: 'Después de eliminar el único → estaVacia()', esperado: true, obtenido: unElemento.estaVacia() });

  // --- Caso: valor que no existe ---
  const conDatos = new ListaEnlazada();
  conDatos.agregarAlFinal({ id: 'P-001', nombre: 'Baleada sencilla', precio: 35, estacion: 'plancha' });
  conDatos.agregarAlFinal({ id: 'P-002', nombre: 'Horchata', precio: 25, estacion: 'bebidas' });
  resultados.push({ descripcion: 'Valor no existe → buscar("Nada")', esperado: null, obtenido: conDatos.buscar('Nada') });
  resultados.push({ descripcion: 'Valor no existe → eliminar("Nada")', esperado: false, obtenido: conDatos.eliminar('Nada') });
  resultados.push({
    descripcion: 'Valor no existe → insertarDespuesDe("Nada", x)',
    esperado: false,
    obtenido: conDatos.insertarDespuesDe('Nada', { id: 'P-999', nombre: 'Fantasma', precio: 0, estacion: 'plancha' }),
  });

  // --- Caso: varios elementos, cabeza y cola ---
  const nombres = (arr) => JSON.stringify(arr.map((p) => p.nombre));
  const plato = (n) => ({ id: n, nombre: n, precio: 10, estacion: 'plancha' });
  const varios = new ListaEnlazada();
  ['A', 'B', 'C'].forEach((n) => varios.agregarAlFinal(plato(n)));
  resultados.push({ descripcion: 'Tres elementos → contarRecursivo()', esperado: 3, obtenido: varios.contarRecursivo() });
  resultados.push({ descripcion: 'Tres elementos → sumaRecursivaPrecios()', esperado: 30, obtenido: varios.sumaRecursivaPrecios() });
  resultados.push({ descripcion: 'Tres elementos → mostrarAlReves()', esperado: '["C","B","A"]', obtenido: nombres(varios.mostrarAlReves()) });
  varios.eliminar('A');
  resultados.push({ descripcion: 'Eliminar la cabeza → mostrar()', esperado: '["B","C"]', obtenido: nombres(varios.mostrar()) });
  varios.eliminar('C');
  varios.agregarAlFinal(plato('D'));
  resultados.push({ descripcion: 'Eliminar la cola y agregar al final → mostrar()', esperado: '["B","D"]', obtenido: nombres(varios.mostrar()) });

  // --- Caso: "llena" ---
  resultados.push({
    descripcion: 'Lista "llena"',
    esperado: 'No aplica',
    obtenido: 'Lista dinámica, sin capacidad fija',
    noAplica: true,
  });

  return resultados;
}

export default function PruebasScreen() {
  const resultados = ejecutarPruebas();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.titulo}>Pruebas de casos límite</Text>
      {resultados.map((r, i) => {
        const pasa = r.noAplica || JSON.stringify(r.esperado) === JSON.stringify(r.obtenido);
        return (
          <View key={i} style={[styles.caja, pasa ? styles.ok : styles.fail]}>
            <Text style={styles.desc}>{r.descripcion}</Text>
            <Text style={styles.linea}>Esperado: {String(r.esperado)}</Text>
            <Text style={styles.linea}>Obtenido: {String(r.obtenido)}</Text>
          </View>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colores.fondo,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colores.textoClaro,
    marginBottom: 14,
  },
  caja: {
    borderWidth: 1.5,
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },
  ok: {
    borderColor: colores.okBorde,
    backgroundColor: colores.okFondo,
  },
  fail: {
    borderColor: colores.errorBorde,
    backgroundColor: colores.errorFondo,
  },
  desc: {
    fontWeight: '700',
    fontSize: 14,
    color: colores.textoOscuro,
    marginBottom: 4,
  },
  linea: {
    fontSize: 13,
    color: colores.textoOscuro,
  },
});