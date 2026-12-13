import { View, Text, Pressable, ScrollView } from 'react-native';
import { colores, fuentes } from '../estilos/tema';
import BotonAtras from '../components/BotonAtras';
//este es el componente que dibuja la foto del plato
import ImagenPlato from '../components/ImagenPlato';

//pantalla de mi pedido:muestra los platos que el cliente eligio y el total
//desde aqui se confirma el pedido y se va a la pantalla de estado
export default function MiPedidoScreen({ atras, pedido, quitarDelPedido, confirmarPedido }) {
  //suma de los precios de todos los platos del pedido
  const total = pedido.reduce((suma, p) => suma + p.precio, 0);

  return (
    <View style={{ flex: 1 }}>
      <BotonAtras atras={atras} />
      <Text style={{ fontFamily: fuentes.cursiva, fontSize: 36, color: colores.durazno, marginBottom: 10 }}>
        Mi pedido
      </Text>

      {/* si no hay platos muestro un mensaje */}
      {pedido.length === 0 ? (
        <View style={{ backgroundColor: colores.crema, borderRadius: 28, padding: 24 }}>
          <Text style={{ fontFamily: fuentes.elegante, fontSize: 18, color: colores.chocolate, textAlign: 'center' }}>
            Todavía no has agregado nada. Vuelve al menú y elige tu primer plato.
          </Text>
        </View>
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          {pedido.map((plato, i) => (
            <View
              key={i}
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                backgroundColor: colores.crema,
                borderRadius: 28,
                padding: 12,
                marginBottom: 10,
              }}
            >
              <ImagenPlato plato={plato} tamano={50} />
              <View style={{ flex: 1, marginLeft: 12 }}>
                <Text style={{ fontFamily: fuentes.modernaMedia, fontSize: 16, color: colores.chocolate }}>
                  {plato.nombre}
                </Text>
                <Text style={{ fontFamily: fuentes.sencilla, color: colores.vino }}>L {plato.precio}</Text>
              </View>
              <Pressable
                onPress={() => quitarDelPedido(i)}
                style={{ backgroundColor: colores.terracota, borderRadius: 16, paddingVertical: 6, paddingHorizontal: 12 }}
              >
                <Text style={{ color: colores.crema, fontFamily: fuentes.sencillaNegrita, fontSize: 12 }}>Quitar</Text>
              </Pressable>
            </View>
          ))}
        </ScrollView>
      )}

      {/*total y boton de confirmar, con margen abajo para la barra de android */}
      <View
        style={{
          backgroundColor: colores.crema,
          borderRadius: 30,
          padding: 20,
          marginTop: 10,
          marginBottom: 30,
        }}
      >
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
          <Text style={{ fontFamily: fuentes.moderna, fontSize: 18, color: colores.chocolate }}>Total</Text>
          <Text style={{ fontFamily: fuentes.moderna, fontSize: 18, color: colores.vino }}>L {total}</Text>
        </View>
        <Pressable
          onPress={confirmarPedido}
          style={{
            backgroundColor: pedido.length === 0 ? colores.terracota : colores.vino,
            borderRadius: 24,
            padding: 14,
            alignItems: 'center',
          }}
        >
          <Text style={{ color: colores.crema, fontFamily: fuentes.moderna, fontSize: 16 }}>Confirmar pedido</Text>
        </Pressable>
      </View>
    </View>
    
  );
}