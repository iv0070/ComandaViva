import { View, Text, Image } from 'react-native';
import imagenesPlatos from './imagenesPlatos';

// muestra la foto del plato y si todavia no hay foto pone un cuadro con la inicial
export default function ImagenPlato({ plato, tamano }) {
  // busco la foto con el id del plato
  const foto = imagenesPlatos[plato?.id];

  // si ya hay foto la muestro
  if (foto) {
    return (
      <Image
        source={foto}
        style={{ width: tamano, height: tamano, borderRadius: 12 }}
      />
    );
  }

  // si no hay foto, cuadro color durazno con la primera letra del nombre
  return (
    <View
      style={{
        width: tamano,
        height: tamano,
        borderRadius: 12,
        backgroundColor: '#FFC990',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Text style={{ color: '#850039', fontSize: tamano / 2, fontWeight: 'bold' }}>
        {(plato?.nombre || '?').charAt(0)}
      </Text>
    </View>
  );
}