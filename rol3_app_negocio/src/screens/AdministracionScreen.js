import { useState } from 'react';
import { ScrollView, View, Text, Button, StyleSheet } from 'react-native';
import ListaEnlazada from '../models/ListaEnlazada';

const datosEjemplo = [
  { id: 'P-001', nombre: 'Baleada sencilla', precio: 35, estacion: 'plancha' },
  { id: 'P-002', nombre: 'Baleada especial', precio: 55, estacion: 'plancha' },
  { id: 'P-003', nombre: 'Pollo a la plancha', precio: 85, estacion: 'plancha' },
  { id: 'P-004', nombre: 'Papas fritas', precio: 40, estacion: 'freidora' },
  { id: 'P-005', nombre: 'Nuggets de pollo', precio: 60, estacion: 'freidora' },
  { id: 'P-006', nombre: 'Alitas BBQ', precio: 90, estacion: 'freidora' },
  { id: 'P-007', nombre: 'Horchata', precio: 25, estacion: 'bebidas' },
  { id: 'P-008', nombre: 'Limonada', precio: 20, estacion: 'bebidas' },
  { id: 'P-009', nombre: 'Cafe americano', precio: 30, estacion: 'bebidas' },
];

function construirMenu() {
  const lista = new ListaEnlazada();
  datosEjemplo.forEach((p) => lista.agregarAlFinal(p));
  return lista;
}

export default function AdministracionScreen({ navigation }) {
  const [menu] = useState(construirMenu); // misma instancia entre renders
  const [platillos, setPlatillos] = useState([]);
  const [traza, setTraza] = useState([]);

  const cargarMenu = () => setPlatillos(menu.mostrar());

  const verPilaDeLlamadas = () => {
    menu.mostrarAlReves(); // vuelve a correr la recursión y llena la traza
    setTraza(menu.obtenerTraza());
  };

  // calcula la profundidad de cada paso para dibujar la "pila" con sangría
  let profundidad = 0;
  const pasosConProfundidad = traza.map((paso) => {
    if (paso.tipo === 'entra') {
      const fila = { ...paso, profundidad };
      profundidad++;
      return fila;
    }
    profundidad--;
    return { ...paso, profundidad };
  });

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Administración</Text>

      <Button title="Ver pruebas de casos límite" onPress={() => navigation.navigate('Pruebas')} />

      <View style={styles.separador} />
      <Button title="Cargar menú" onPress={cargarMenu} />

      {platillos.length > 0 && (
        <>
          <Text style={styles.subtitulo}>Nodos de la lista (menú)</Text>
          <ScrollView horizontal>
            {platillos.map((p, i) => (
              <View key={p.id} style={styles.filaConFlecha}>
                <View style={styles.nodo}>
                  <Text style={styles.nodoTexto}>{p.nombre}</Text>
                  <Text style={styles.nodoSub}>L{p.precio} · {p.estacion}</Text>
                </View>
                <Text style={styles.flecha}>→</Text>
              </View>
            ))}
            <Text style={styles.flecha}>null</Text>
          </ScrollView>
          <Text style={styles.hint}>Desliza hacia la derecha para ver los demás platillos →</Text>
        </>
      )}

      <View style={styles.separador} />
      <Button title="Ver pila de llamadas (mostrarAlReves)" onPress={verPilaDeLlamadas} />

      {pasosConProfundidad.length > 0 && (
        <>
          <Text style={styles.subtitulo}>Pila de llamadas</Text>
          {pasosConProfundidad.map((paso, i) => (
            <View
              key={i}
              style={[
                styles.pasoCaja,
                { marginLeft: paso.profundidad * 16 },
                paso.tipo === 'entra' ? styles.entra : styles.sale,
              ]}
            >
              <Text>
                {paso.tipo === 'entra' ? '↳ entra: ' : '↰ sale: '}
                {paso.nombre ?? '(caso base)'}
              </Text>
            </View>
          ))}
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  subtitulo: { fontSize: 16, fontWeight: '600', marginTop: 16, marginBottom: 8 },
  separador: { height: 16 },
  filaConFlecha: { flexDirection: 'row', alignItems: 'center' },
  nodo: { borderWidth: 1, borderRadius: 6, padding: 8, minWidth: 110 },
  nodoTexto: { fontWeight: '600' },
  nodoSub: { fontSize: 12, color: '#555' },
  flecha: { marginHorizontal: 6, fontSize: 16 },
  pasoCaja: { borderWidth: 1, borderRadius: 4, padding: 6, marginBottom: 4 },
  entra: { borderColor: '#2a6', backgroundColor: '#eaffea' },
  sale: { borderColor: '#b55', backgroundColor: '#fff0e8' },
  hint: { fontSize: 12, color: '#888', marginTop: 4 },
});