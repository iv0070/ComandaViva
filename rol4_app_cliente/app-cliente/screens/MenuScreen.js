import { View, Text, Pressable, ScrollView } from 'react-native';
import { colores, fuentes } from '../estilos/tema';
import Logo from '../components/logo';

import ImagenPlato from '../components/ImagenPlato';

//pantalla del menu es la primera que sale
//muestra los platos que vienen de menu.txt y desde aqui se va a las demas pantallas
export default function MenuScreen({ irA, menu, setPlatoElegido, pedido }) {
  //al tocar un plato lo guardo y me voy al detalle
  const verPlato = (plato) => {
    setPlatoElegido(plato);
    irA('Detalle');
  };

  //suma de lo que lleva el pedido
  const total = pedido.reduce((suma, p) => suma + p.precio, 0);

  return (
    <View style={{ flex: 1 }}>
      {/* encabezado: espacio del logo + nombre de la marca */}
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 14 }}>
        <Logo tamano={54} />
        <View>
          <Text style={{ fontFamily: fuentes.cursiva, fontSize: 30, color: colores.durazno }}>ComandaViva</Text>
          <Text style={{ fontFamily: fuentes.elegante, fontSize: 15, color: colores.crema }}>
            Pide desde la fila, recoge sin fila
          </Text>
        </View>
      </View>

      <Text style={{ fontFamily: fuentes.moderna, fontSize: 26, color: colores.crema, marginBottom: 12 }}>
        ¿Qué se te antoja hoy?
      </Text>

      {/* botones chiquitos para ir a las otras pantallas */}
      <View style={{ flexDirection: 'row', gap: 8, marginBottom: 14 }}>
        {['Historial', 'Avisos', 'Pruebas'].map((nombre) => (
          <Pressable
            key={nombre}
            onPress={() => irA(nombre)}
            style={{ backgroundColor: colores.durazno, paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20 }}
          >
            <Text style={{ color: colores.chocolate, fontFamily: fuentes.sencillaNegrita }}>{nombre}</Text>
          </Pressable>
        ))}
      </View>

      {/* lista de platos, cada plato es una tarjeta */}
      <ScrollView showsVerticalScrollIndicator={false}>
        {menu.map((plato) => (
          <Pressable
            key={plato.id}
            onPress={() => verPlato(plato)}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              backgroundColor: colores.crema,
              borderRadius: 28,
              padding: 12,
              marginBottom: 12,
            }}
          >
            {/* aqui va la foto del plato (o la inicial si todavia no hay foto) */}
            <ImagenPlato plato={plato} tamano={64} />
            <View style={{ flex: 1, marginLeft: 14 }}>
              <Text style={{ fontFamily: fuentes.moderna, fontSize: 17, color: colores.chocolate }}>
                {plato.nombre}
              </Text>
              <View
                style={{
                  alignSelf: 'flex-start',
                  backgroundColor: colores.terracota,
                  borderRadius: 10,
                  paddingHorizontal: 10,
                  paddingVertical: 2,
                  marginVertical: 4,
                }}
              >
                <Text style={{ fontFamily: fuentes.sencilla, fontSize: 12, color: colores.crema }}>
                  {plato.estacion}
                </Text>
              </View>
              <Text style={{ fontFamily: fuentes.modernaMedia, fontSize: 16, color: colores.vino }}>
                L {plato.precio}
              </Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>

      {/* barra de abajo con el pedido, tiene margen para que la barra de android no la tape */}
      <Pressable
        onPress={() => irA('MiPedido')}
        style={{
          backgroundColor: colores.crema,
          borderRadius: 30,
          paddingVertical: 16,
          paddingHorizontal: 22,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: 8,
          marginBottom: 30,
        }}
      >
        <Text style={{ color: colores.vino, fontFamily: fuentes.moderna, fontSize: 16 }}>
          Ver mi pedido ({pedido.length})
        </Text>
        <Text style={{ color: colores.chocolate, fontFamily: fuentes.modernaMedia, fontSize: 16 }}>L {total}</Text>
      </Pressable>
    </View>
  );
}