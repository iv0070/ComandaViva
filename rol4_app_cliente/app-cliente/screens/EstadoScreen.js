import { View, Text, ScrollView } from 'react-native';
import BotonAtras from '../components/BotonAtras';
import BotonApp from '../components/BotonApp';
import comandasListasTexto from '../datos/comandasListasTexto';
import { leerComandasListas, ordenLista } from '../utils/leerArchivos';
import { colores, fuentes } from '../estilos/tema';

//pantalla de estado: muestra el ultimo pedido y en que va
//lee comandas_listas.txt para saber si la cocina ya termino todas las partes
export default function EstadoScreen({ atras, irA, avisos, refrescar, historialPedidos }) {
  //el pedido mas nuevo es el primero del historial
  const ultimo = historialPedidos[0];

  //saco las estaciones que necesita el pedido (new Set quita las repetidas)
  const estaciones = ultimo ? [...new Set(ultimo.platos.map((p) => p.estacion))] : [];
  //el pedido 1 es la orden O-001, el 2 es O-002 y asi
  const idOrden = ultimo ? 'O-' + String(ultimo.numero).padStart(3, '0') : '';
  //leo el texto de la cocina y reviso si ya esta lista
  const comandas = leerComandasListas(comandasListasTexto);
  const listo = ultimo ? ordenLista(idOrden, estaciones, comandas) : false;

  //las tres etapas que ve el cliente
  const etapas = [
    { nombre: 'Recibido', activa: !!ultimo },
    { nombre: 'En preparacion', activa: !!ultimo },
    { nombre: 'Listo para recoger', activa: listo },
  ];

  //si ya esta lista meto el aviso a la cola, una sola vez por pedido
  const actualizarEstado = () => {
    if (listo && !ultimo.avisoListo) {
      avisos.enqueue('Listo para recoger: el pedido esta completo');
      //marco el pedido para no repetir el aviso
      ultimo.avisoListo = true;
    }
    refrescar();
  };

  return (
    <View style={{ flex: 1 }}>
      <BotonAtras atras={atras} />

      <Text style={{ fontFamily: fuentes.cursiva, fontSize: 32, color: colores.durazno, marginBottom: 10 }}>
        Estado de tu pedido
      </Text>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/*si todavia no hay pedidos muestro un mensaje */}
        {!ultimo && (
          <View style={{ backgroundColor: colores.crema, borderRadius: 20, padding: 16, marginBottom: 12 }}>
            <Text style={{ fontFamily: fuentes.moderna, fontSize: 15, color: colores.chocolate }}>
              Todavia no has confirmado ningun pedido
            </Text>
          </View>
        )}

        {ultimo && (
          <>
            {/*tarjeta con el numero, los platos y el total */}
            <View style={{ backgroundColor: colores.crema, borderRadius: 24, padding: 16, marginBottom: 12 }}>
              <Text style={{ fontFamily: fuentes.moderna, fontSize: 18, color: colores.vino, marginBottom: 6 }}>
                Pedido #{ultimo.numero} ({idOrden})
              </Text>
              {ultimo.platos.map((plato, i) => (
                <Text key={i} style={{ fontFamily: fuentes.sencilla, fontSize: 14, color: colores.chocolate }}>
                  - {plato.nombre}
                </Text>
              ))}
              <Text style={{ fontFamily: fuentes.modernaMedia, fontSize: 16, color: colores.vino, marginTop: 8 }}>
                Total: L {ultimo.total}
              </Text>
            </View>

            {/*las tres etapas, las que ya pasaron salen en durazno */}
            {etapas.map((e) => (
              <View
                key={e.nombre}
                style={{
                  backgroundColor: e.activa ? colores.durazno : colores.terracota,
                  borderRadius: 16,
                  padding: 12,
                  marginBottom: 8,
                }}
              >
                <Text
                  style={{
                    fontFamily: fuentes.moderna,
                    fontSize: 15,
                    color: e.activa ? colores.chocolate : colores.crema,
                  }}
                >
                  {e.activa ? '✓ ' : '… '}
                  {e.nombre}
                </Text>
              </View>
            ))}
          </>
        )}

        <Text style={{ fontFamily: fuentes.elegante, fontSize: 16, color: colores.crema, marginVertical: 8 }}>
          Avisos pendientes: {avisos.tamano()}
        </Text>

        <View style={{ marginBottom: 30 }}>
          {ultimo && <BotonApp texto="Actualizar estado" onPress={actualizarEstado} />}
          <BotonApp texto="Ver bandeja de avisos" onPress={() => irA('Avisos')} tipo="secundario" />
          <BotonApp texto="Ver historial" onPress={() => irA('Historial')} tipo="secundario" />
        </View>
      </ScrollView>
    </View>
  );
}