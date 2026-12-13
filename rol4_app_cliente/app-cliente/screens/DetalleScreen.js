import { useState } from 'react';
//Image sirve para mostrar el gif de los gatitos
import { View, Text, Pressable } from 'react-native';
//expo-image dibuja mejor los gif animados
import { Image } from 'expo-image';
import { colores, fuentes } from '../estilos/tema';
import BotonAtras from '../components/BotonAtras';
//este es el componente que dibuja la foto del plato
import ImagenPlato from '../components/ImagenPlato';

//pantalla de detalle:muestra los datos del plato que se toco en el menu
//tiene el boton atras:un boton para agregar al pedido y otro para ir a mi pedido
export default function DetalleScreen({ atras, irA, platoElegido, agregarAlPedido }) {
  //sirve para mostrar el aviso de que ya se agrego
  const [agregado, setAgregado] = useState(false);

  //si por alguna razon no hay plato aviso en vez de que se caiga la app
  if (platoElegido === null) {
    return (
      <View>
        <BotonAtras atras={atras} />
        <Text style={{ color: colores.crema, fontFamily: fuentes.sencilla, fontSize: 18 }}>
          No hay ningún plato elegido
        </Text>
      </View>
    );
  }

  const agregar = () => {
    agregarAlPedido(platoElegido);
    setAgregado(true);
  };

  return (
    <View style={{ flex: 1 }}>
      <BotonAtras atras={atras} />

      {/* parte de arriba, aqui va la foto grande del plato */}
      <View style={{ alignItems: 'center', marginBottom: -50, zIndex: 1 }}>
        <View
          style={{
            backgroundColor: colores.terracota,
            borderRadius: 100,
            padding: 12,
          }}
        >
          <ImagenPlato plato={platoElegido} tamano={170} />
        </View>
      </View>

      {/* hoja crema con los datos del plato */}
      <View
        style={{
          flex: 1,
          backgroundColor: colores.crema,
          borderTopLeftRadius: 40,
          borderTopRightRadius: 40,
          paddingTop: 70,
          paddingHorizontal: 24,
          marginHorizontal: -20,
        }}
      >
        <Text style={{ fontFamily: fuentes.moderna, fontSize: 26, color: colores.chocolate, textAlign: 'center' }}>
          {platoElegido.nombre}
        </Text>
        <Text style={{ fontFamily: fuentes.elegante, fontSize: 18, color: colores.terracota, textAlign: 'center' }}>
          Se prepara en {platoElegido.estacion}
        </Text>
        <Text
          style={{
            fontFamily: fuentes.cursiva,
            fontSize: 38,
            color: colores.vino,
            textAlign: 'center',
            marginVertical: 14,
          }}
        >
          L {platoElegido.precio}
        </Text>

        <Pressable

          onPress={agregar}
          style={{ backgroundColor: colores.vino, borderRadius: 30, padding: 16, alignItems: 'center' }}
        >
          <Text style={{ color: colores.crema, fontFamily: fuentes.moderna, fontSize: 16 }}>Agregar al pedido</Text>
        </Pressable>

        {agregado && (
          <Text style={{ fontFamily: fuentes.sencilla, color: colores.terracota, textAlign: 'center', marginTop: 8 }}>
            ¡Plato agregado a tu pedido!
          </Text>
        )}

        <Pressable
          onPress={() => irA('MiPedido')}
          style={{
            backgroundColor: colores.durazno,
            borderRadius: 30,
            padding: 16,
            alignItems: 'center',
            marginTop: 12,
          }}
        >
          <Text style={{ color: colores.chocolate, fontFamily: fuentes.moderna, fontSize: 16 }}>Ir a Mi pedido</Text>
        </Pressable>
        {/* los gatitos chef animados, es un gif que esta en la carpeta assets */}
        <Image
          source={require('../assets/gatoschef2.gif')}
          style={{ width: 160, height: 156, alignSelf: 'center', marginTop: 20 }}
          contentFit="contain"
        />
      </View>
    </View>
  );
}