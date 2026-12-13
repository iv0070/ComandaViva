import { View, Text, ScrollView } from 'react-native';
//expo-image dibuja mejor los gif animados
import { Image } from 'expo-image';
import BotonAtras from '../components/BotonAtras';
import BotonApp from '../components/BotonApp';
import { colores, fuentes } from '../estilos/tema';

//pantalla de historial: lista los pedidos que ya se confirmaron
//el mas nuevo sale primero porque asi lo guarda App.js
//repetirPedido carga los platos de un pedido viejo y manda a mi pedido
export default function HistorialScreen({ atras, historialPedidos, repetirPedido }) {
  return (
    <View style={{ flex: 1 }}>
      <BotonAtras atras={atras} />

      <Text style={{ fontFamily: fuentes.cursiva, fontSize: 32, color: colores.durazno, marginBottom: 10 }}>
        Historial
      </Text>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/*si no hay pedidos todavia muestro un mensaje */}
        {historialPedidos.length === 0 && (
          <View style={{ backgroundColor: colores.crema, borderRadius: 20, padding: 16 }}>
            <Text style={{ fontFamily: fuentes.moderna, fontSize: 15, color: colores.chocolate }}>
              Todavia no tienes pedidos en el historial
            </Text>
          </View>
        )}

        {/*una tarjeta por cada pedido */}
        {historialPedidos.map((p) => (
          <View
            key={p.numero}
            style={{ backgroundColor: colores.crema, borderRadius: 24, padding: 16, marginBottom: 12 }}
          >
            <Text style={{ fontFamily: fuentes.moderna, fontSize: 18, color: colores.vino, marginBottom: 6 }}>
              Pedido #{p.numero}
            </Text>
            {p.platos.map((plato, i) => (
              <Text key={i} style={{ fontFamily: fuentes.sencilla, fontSize: 14, color: colores.chocolate }}>
                - {plato.nombre}
              </Text>
            ))}
            <Text style={{ fontFamily: fuentes.modernaMedia, fontSize: 16, color: colores.vino, marginVertical: 8 }}>
              Total: L {p.total}
            </Text>
            {/*al tocar se carga este pedido como pedido actual */}
            <BotonApp texto="Repetir pedido" onPress={() => repetirPedido(p.platos)} />
          </View>
        ))}

        {/*el gatito chef animado, es un gif que esta en la carpeta assets */}
        <Image
          source={require('../assets/gatochef.gif')}
          style={{ width: 300, height: 180, alignSelf: 'center', marginTop: 10, marginBottom: 20 }}
          contentFit="contain"
        />
      </ScrollView>
    </View>
  );
}