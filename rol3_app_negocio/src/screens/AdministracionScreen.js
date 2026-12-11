import { useState } from 'react';
import { ScrollView, View, Text, Button, TextInput, Share, StyleSheet } from 'react-native';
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

function parseMenuTexto(texto) {
  return texto
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l.length > 0 && !l.startsWith('#'))
    .map((linea) => {
      const [id, nombre, precio, estacion] = linea.split('|');
      return { id, nombre, precio: Number(precio), estacion };
    });
}

export default function AdministracionScreen({ navigation }) {
  const [menu, setMenu] = useState(construirMenu);
  const [platillos, setPlatillos] = useState([]);
  const [traza, setTraza] = useState([]);

  // --- Importar ---
  const [textoImportar, setTextoImportar] = useState('');
  const importarMenu = () => {
    const importados = parseMenuTexto(textoImportar);
    const nuevaLista = new ListaEnlazada();
    importados.forEach((p) => nuevaLista.agregarAlFinal(p));
    setMenu(nuevaLista);
    setPlatillos(nuevaLista.mostrar());
    setTraza([]);
    setTextoImportar('');
  };

  const cargarMenu = () => setPlatillos(menu.mostrar());

  // --- Buscar ---
  const [nombreBuscar, setNombreBuscar] = useState('');
  const [resultadoBusqueda, setResultadoBusqueda] = useState(null);
  const buscarPlatillo = () => {
    const nodo = menu.buscar(nombreBuscar);
    setResultadoBusqueda(nodo ? `${nodo.valor.nombre} · L${nodo.valor.precio} · ${nodo.valor.estacion}` : 'No encontrado');
  };

  // --- Insertar especial del día (insertarDespuesDe) ---
  const [contadorEspeciales, setContadorEspeciales] = useState(1);
  const [refEspecial, setRefEspecial] = useState('');
  const [nombreEspecial, setNombreEspecial] = useState('');
  const [precioEspecial, setPrecioEspecial] = useState('');
  const [estacionEspecial, setEstacionEspecial] = useState('');
  const [mensajeEspecial, setMensajeEspecial] = useState('');
  const agregarEspecial = () => {
    if (!refEspecial.trim() || !nombreEspecial.trim() || !precioEspecial.trim() || !estacionEspecial.trim()) {
      setMensajeEspecial('Completa todos los campos antes de agregar');
      return;
    }
    const exito = menu.insertarDespuesDe(refEspecial.trim(), {
      id: `P-ESP-${String(contadorEspeciales).padStart(3, '0')}`,
      nombre: nombreEspecial.trim(),
      precio: Number(precioEspecial),
      estacion: estacionEspecial.trim().toLowerCase(),
    });
    setMensajeEspecial(exito ? 'Especial agregado' : `No se encontró "${refEspecial}"`);
    if (exito) {
      setContadorEspeciales((n) => n + 1);
      setPlatillos(menu.mostrar());
      setRefEspecial('');
      setNombreEspecial('');
      setPrecioEspecial('');
      setEstacionEspecial('');
    }
  };

  // --- Eliminar plato agotado ---
  const [nombreEliminar, setNombreEliminar] = useState('');
  const [mensajeEliminar, setMensajeEliminar] = useState('');
  const eliminarPlato = () => {
    const exito = menu.eliminar(nombreEliminar);
    setMensajeEliminar(exito ? 'Plato eliminado' : `No se encontró "${nombreEliminar}"`);
    if (exito) {
      setPlatillos(menu.mostrar());
      setNombreEliminar('');
    }
  };

  // --- Suma recursiva de precios (combo del día = menú completo, por ahora) ---
  const [sumaCombo, setSumaCombo] = useState(null);
  const calcularCombo = () => setSumaCombo(menu.sumaRecursivaPrecios());

  // --- Pila de llamadas ---
  const verPilaDeLlamadas = () => {
    menu.mostrarAlReves();
    setTraza(menu.obtenerTraza());
  };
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

  // --- Exportar ---
  const generarTextoExportado = () => {
    const lineas = menu.mostrar().map((p) => `${p.id}|${p.nombre}|${p.precio}|${p.estacion}`);
    return ['#id_plato|nombre|precio|estacion', ...lineas].join('\n');
  };
  const exportarMenu = async () => {
    try {
      await Share.share({ message: generarTextoExportado() });
    } catch (e) {
      console.log('Error al compartir', e);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Administración</Text>

      <Button title="Ver pruebas de casos límite" onPress={() => navigation.navigate('Pruebas')} />

      <View style={styles.seccion}>
        <Text style={styles.subtitulo}>Importar menú (pega el contenido de datos/menu.txt)</Text>
        <TextInput
          style={styles.textArea}
          multiline
          placeholder={'#id_plato|nombre|precio|estacion\nP-001|Baleada sencilla|35|plancha'}
          value={textoImportar}
          onChangeText={setTextoImportar}
        />
        <Button title="Importar" onPress={importarMenu} />
      </View>

      <View style={styles.separador} />
      <Button title="Cargar menú" onPress={cargarMenu} />

      {platillos.length > 0 && (
        <>
          <Text style={styles.subtitulo}>Nodos de la lista (menú)</Text>
          <ScrollView horizontal>
            {platillos.map((p) => (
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

      <View style={styles.seccion}>
        <Text style={styles.subtitulo}>Buscar por nombre</Text>
        <TextInput style={styles.input} placeholder="Nombre del plato" value={nombreBuscar} onChangeText={setNombreBuscar} />
        <Button title="Buscar" onPress={buscarPlatillo} />
        {resultadoBusqueda !== null && <Text>{resultadoBusqueda}</Text>}
      </View>

      <View style={styles.seccion}>
        <Text style={styles.subtitulo}>Agregar especial del día (después de un plato)</Text>
        <TextInput style={styles.input} placeholder="Va después de (nombre existente)" value={refEspecial} onChangeText={setRefEspecial} />
        <TextInput style={styles.input} placeholder="Nombre del especial" value={nombreEspecial} onChangeText={setNombreEspecial} />
        <TextInput style={styles.input} placeholder="Precio" keyboardType="numeric" value={precioEspecial} onChangeText={setPrecioEspecial} />
        <TextInput style={styles.input} placeholder="Estación (plancha/freidora/bebidas)" value={estacionEspecial} onChangeText={setEstacionEspecial} />
        <Button title="Agregar especial" onPress={agregarEspecial} />
        {mensajeEspecial !== '' && <Text>{mensajeEspecial}</Text>}
      </View>

      <View style={styles.seccion}>
        <Text style={styles.subtitulo}>Eliminar plato agotado</Text>
        <TextInput style={styles.input} placeholder="Nombre del plato" value={nombreEliminar} onChangeText={setNombreEliminar} />
        <Button title="Eliminar" onPress={eliminarPlato} />
        {mensajeEliminar !== '' && <Text>{mensajeEliminar}</Text>}
      </View>

      <View style={styles.seccion}>
        <Text style={styles.subtitulo}>Combo del día (suma recursiva de precios)</Text>
        <Button title="Calcular total del menú" onPress={calcularCombo} />
        {sumaCombo !== null && <Text>Total: L{sumaCombo}</Text>}
      </View>

      <View style={styles.separador} />
      <Button title="Ver pila de llamadas (mostrarAlReves)" onPress={verPilaDeLlamadas} />
      {pasosConProfundidad.length > 0 && (
        <>
          <Text style={styles.subtitulo}>Pila de llamadas</Text>
          {pasosConProfundidad.map((paso, i) => (
            <View
              key={i}
              style={[styles.pasoCaja, { marginLeft: paso.profundidad * 16 }, paso.tipo === 'entra' ? styles.entra : styles.sale]}
            >
              <Text>
                {paso.tipo === 'entra' ? '↳ entra: ' : '↰ sale: '}
                {paso.nombre ?? '(caso base)'}
              </Text>
            </View>
          ))}
        </>
      )}

      <View style={styles.seccion}>
        <Text style={styles.subtitulo}>Exportar menú actualizado</Text>
        <Button title="Compartir menú (para guardar como datos/menu.txt)" onPress={exportarMenu} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 12 },
  subtitulo: { fontSize: 16, fontWeight: '600', marginTop: 8, marginBottom: 8 },
  seccion: { marginTop: 16, borderTopWidth: 1, borderTopColor: '#ddd', paddingTop: 12 },
  separador: { height: 16 },
  input: { borderWidth: 1, borderRadius: 6, padding: 8, marginBottom: 8 },
  textArea: { borderWidth: 1, borderRadius: 6, padding: 8, marginBottom: 8, minHeight: 80, textAlignVertical: 'top' },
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