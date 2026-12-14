import { useState } from 'react';
import {
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Share,
  StyleSheet,
} from 'react-native';
import ListaEnlazada from '../models/ListaEnlazada';
import { colores } from '../styles/theme';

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

function medirOperacion(fn, repeticiones) {
  const inicio = performance.now();
  for (let i = 0; i < repeticiones; i++) fn();
  const fin = performance.now();
  return (fin - inicio) / repeticiones;
}

function BotonAccion({ titulo, onPress }) {
  return (
    <TouchableOpacity style={styles.boton} onPress={onPress}>
      <Text style={styles.botonTexto}>{titulo}</Text>
    </TouchableOpacity>
  );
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
    setResultadoBusqueda(
      nodo
        ? `${nodo.valor.nombre} · L ${nodo.valor.precio} · ${nodo.valor.estacion}`
        : 'No encontrado'
    );
  };

  // --- Insertar especial del día (insertarDespuesDe) ---
  const [contadorEspeciales, setContadorEspeciales] = useState(1);
  const [refEspecial, setRefEspecial] = useState('');
  const [nombreEspecial, setNombreEspecial] = useState('');
  const [precioEspecial, setPrecioEspecial] = useState('');
  const [estacionEspecial, setEstacionEspecial] = useState('');
  const [mensajeEspecial, setMensajeEspecial] = useState('');
  const agregarEspecial = () => {
    const precioNum = Number(precioEspecial);
    if (
      !refEspecial.trim() ||
      !nombreEspecial.trim() ||
      !precioEspecial.trim() ||
      Number.isNaN(precioNum) ||
      precioNum <= 0 ||
      !estacionEspecial.trim()
    ) {
      setMensajeEspecial('Completa todos los campos con un precio válido');
      return;
    }
    const exito = menu.insertarDespuesDe(refEspecial.trim(), {
      id: `P-ESP-${String(contadorEspeciales).padStart(3, '0')}`,
      nombre: nombreEspecial.trim(),
      precio: precioNum,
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

  // --- Suma recursiva de precios ---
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
    const lineas = menu
      .mostrar()
      .map((p) => `${p.id}|${p.nombre}|${p.precio}|${p.estacion}`);
    return ['#id_plato|nombre|precio|estacion', ...lineas].join('\n');
  };
  const exportarMenu = async () => {
    try {
      await Share.share({ message: generarTextoExportado() });
    } catch (e) {
      console.log('Error al compartir', e);
    }
  };

  // --- Experimento Big O ---
  const [resultadosBigO, setResultadosBigO] = useState([]);
  const correrExperimentoBigO = () => {
    const tamanos = [100, 1000, 10000];
    const resultados = tamanos.map((n) => {
      const lista = new ListaEnlazada();
      for (let i = 0; i < n; i++) {
        lista.agregarAlFinal({
          id: `P-${i}`,
          nombre: `Plato ${i}`,
          precio: 10,
          estacion: 'plancha',
        });
      }
      const tiempoBuscar = medirOperacion(() => lista.buscar('No existe'), 20);
      const tiempoTamano = medirOperacion(() => lista.tamano(), 2000);
      return {
        n,
        tiempoBuscar: Number(tiempoBuscar.toFixed(4)),
        tiempoTamano: Number(tiempoTamano.toFixed(4)),
      };
    });
    setResultadosBigO(resultados);
    console.log('Big O:', JSON.stringify(resultados));
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Administración</Text>

      <View style={styles.tarjeta}>
        <BotonAccion
          titulo="Ver pruebas de casos límite"
          onPress={() => navigation.navigate('Pruebas')}
        />
      </View>

      <View style={styles.tarjeta}>
        <Text style={styles.subtitulo}>
          Importar menú (pega el contenido de datos/menu.txt)
        </Text>
        <TextInput
          style={styles.textArea}
          multiline
          placeholder={'#id_plato|nombre|precio|estacion\nP-001|Baleada sencilla|35|plancha'}
          placeholderTextColor={colores.textoSecundario}
          value={textoImportar}
          onChangeText={setTextoImportar}
        />
        <BotonAccion titulo="Importar" onPress={importarMenu} />
      </View>

      <View style={styles.tarjeta}>
        <BotonAccion titulo="Cargar menú" onPress={cargarMenu} />

        {platillos.length > 0 && (
          <>
            <Text style={styles.subtitulo}>Nodos de la lista (menú)</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {platillos.map((p) => (
                <View key={p.id} style={styles.filaConFlecha}>
                  <View style={styles.nodo}>
                    <Text style={styles.nodoTexto}>{p.nombre}</Text>
                    <View style={styles.badgeEstacion}>
                      <Text style={styles.badgeTexto}>{p.estacion}</Text>
                    </View>
                    <Text style={styles.nodoSub}>L {p.precio}</Text>
                  </View>
                  <Text style={styles.flecha}>→</Text>
                </View>
              ))}
              <View style={styles.nodoNull}>
                <Text style={styles.nodoNullTexto}>null</Text>
              </View>
            </ScrollView>
            <Text style={styles.hint}>
              Desliza hacia la derecha para ver los demás platillos →
            </Text>
          </>
        )}
      </View>

      <View style={styles.tarjeta}>
        <Text style={styles.subtitulo}>Buscar por nombre</Text>
        <TextInput
          style={styles.input}
          placeholder="Nombre del plato"
          placeholderTextColor={colores.textoSecundario}
          value={nombreBuscar}
          onChangeText={setNombreBuscar}
        />
        <BotonAccion titulo="Buscar" onPress={buscarPlatillo} />
        {resultadoBusqueda !== null && (
          <Text style={styles.resultadoTexto}>{resultadoBusqueda}</Text>
        )}
      </View>

      <View style={styles.tarjeta}>
        <Text style={styles.subtitulo}>
          Agregar especial del día (después de un plato)
        </Text>
        <TextInput
          style={styles.input}
          placeholder="Va después de (nombre existente)"
          placeholderTextColor={colores.textoSecundario}
          value={refEspecial}
          onChangeText={setRefEspecial}
        />
        <TextInput
          style={styles.input}
          placeholder="Nombre del especial"
          placeholderTextColor={colores.textoSecundario}
          value={nombreEspecial}
          onChangeText={setNombreEspecial}
        />
        <TextInput
          style={styles.input}
          placeholder="Precio"
          placeholderTextColor={colores.textoSecundario}
          keyboardType="numeric"
          value={precioEspecial}
          onChangeText={setPrecioEspecial}
        />
        <TextInput
          style={styles.input}
          placeholder="Estación (plancha/freidora/bebidas)"
          placeholderTextColor={colores.textoSecundario}
          value={estacionEspecial}
          onChangeText={setEstacionEspecial}
        />
        <BotonAccion titulo="Agregar especial" onPress={agregarEspecial} />
        {mensajeEspecial !== '' && (
          <Text style={styles.resultadoTexto}>{mensajeEspecial}</Text>
        )}
      </View>

      <View style={styles.tarjeta}>
        <Text style={styles.subtitulo}>Eliminar plato agotado</Text>
        <TextInput
          style={styles.input}
          placeholder="Nombre del plato"
          placeholderTextColor={colores.textoSecundario}
          value={nombreEliminar}
          onChangeText={setNombreEliminar}
        />
        <BotonAccion titulo="Eliminar" onPress={eliminarPlato} />
        {mensajeEliminar !== '' && (
          <Text style={styles.resultadoTexto}>{mensajeEliminar}</Text>
        )}
      </View>

      <View style={styles.tarjeta}>
        <Text style={styles.subtitulo}>
          Combo del día (suma recursiva de precios)
        </Text>
        <BotonAccion titulo="Calcular total del menú" onPress={calcularCombo} />
        {sumaCombo !== null && (
          <Text style={styles.resultadoTexto}>Total: L {sumaCombo}</Text>
        )}
      </View>

      <View style={styles.tarjeta}>
        <BotonAccion
          titulo="Ver pila de llamadas (mostrarAlReves)"
          onPress={verPilaDeLlamadas}
        />
        {pasosConProfundidad.length > 0 && (
          <>
            <Text style={styles.subtitulo}>Pila de llamadas</Text>
            {pasosConProfundidad.map((paso, i) => (
              <View
                key={i}
                style={[
                  styles.pasoCaja,
                  { marginLeft: paso.profundidad * 14 },
                  paso.tipo === 'entra' ? styles.entra : styles.sale,
                ]}
              >
                <Text style={styles.pasoTexto}>
                  {paso.tipo === 'entra' ? '↳ entra: ' : '↰ sale: '}
                  {paso.nombre ?? '(caso base)'}
                </Text>
              </View>
            ))}
          </>
        )}
      </View>

      <View style={styles.tarjeta}>
        <Text style={styles.subtitulo}>Exportar menú actualizado</Text>
        <BotonAccion
          titulo="Compartir menú (para guardar como datos/menu.txt)"
          onPress={exportarMenu}
        />
      </View>

      <View style={styles.tarjeta}>
        <Text style={styles.subtitulo}>Experimento Big O</Text>
        <BotonAccion titulo="Correr experimento" onPress={correrExperimentoBigO} />
        {resultadosBigO.map((r) => (
          <Text key={r.n} style={styles.resultadoTexto}>
            n={r.n} → buscar: {r.tiempoBuscar} ms · tamano: {r.tiempoTamano} ms
          </Text>
        ))}
      </View>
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colores.textoClaro,
    marginBottom: 14,
  },
  tarjeta: {
    backgroundColor: colores.tarjeta,
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: colores.borde,
  },
  subtitulo: {
    fontSize: 16,
    fontWeight: '700',
    color: colores.textoOscuro,
    marginTop: 4,
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colores.borde,
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    color: colores.textoOscuro,
  },
  textArea: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: colores.borde,
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    minHeight: 84,
    textAlignVertical: 'top',
    color: colores.textoOscuro,
  },
  boton: {
    backgroundColor: colores.acento,
    paddingVertical: 11,
    paddingHorizontal: 16,
    borderRadius: 20,
    alignItems: 'center',
    marginTop: 4,
  },
  botonTexto: {
    color: colores.acentoTexto,
    fontWeight: 'bold',
    fontSize: 14,
  },
  resultadoTexto: {
    marginTop: 10,
    fontSize: 14,
    fontWeight: '600',
    color: colores.textoOscuro,
  },
  filaConFlecha: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  nodo: {
    backgroundColor: colores.tarjetaSecundaria,
    borderWidth: 1.5,
    borderColor: colores.estacion,
    borderRadius: 10,
    padding: 10,
    minWidth: 120,
  },
  nodoTexto: {
    fontWeight: '700',
    color: colores.textoOscuro,
    marginBottom: 4,
  },
  badgeEstacion: {
    alignSelf: 'flex-start',
    backgroundColor: colores.estacion,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginBottom: 4,
  },
  badgeTexto: {
    color: colores.textoClaro,
    fontSize: 11,
    fontWeight: '600',
  },
  nodoSub: {
    fontSize: 13,
    fontWeight: '600',
    color: colores.textoSecundario,
  },
  flecha: {
    marginHorizontal: 8,
    fontSize: 18,
    fontWeight: 'bold',
    color: colores.fondo,
  },
  nodoNull: {
    justifyContent: 'center',
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: colores.tarjetaSecundaria,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colores.textoSecundario,
  },
  nodoNullTexto: {
    color: colores.textoSecundario,
    fontWeight: '600',
  },
  pasoCaja: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 8,
    marginBottom: 6,
  },
  pasoTexto: {
    color: colores.textoOscuro,
    fontSize: 13,
  },
  entra: {
    borderColor: colores.entraBorde,
    backgroundColor: colores.entraFondo,
  },
  sale: {
    borderColor: colores.saleBorde,
    backgroundColor: colores.saleFondo,
  },
  hint: {
    fontSize: 12,
    color: colores.textoSecundario,
    marginTop: 8,
  },
});