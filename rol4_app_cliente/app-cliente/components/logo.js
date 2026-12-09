import { View, Text, Image } from 'react-native';
import { colores, fuentes, LOGO } from '../estilos/tema';

// muestra el logo (ahorita solo se mostrara un circulo)
export default function Logo({ tamano = 56 }) {
  if (LOGO !== null) {
    return (
      <Image
        source={LOGO}
        style={{ width: tamano, height: tamano, borderRadius: tamano / 2 }}
        resizeMode="contain"
      />
    );
  }
  return (
    <View
      style={{
        width: tamano,
        height: tamano,
        borderRadius: tamano / 2,
        borderWidth: 2,
        borderStyle: 'dashed',
        borderColor: colores.durazno,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Text style={{ color: colores.durazno, fontFamily: fuentes.sencillaNegrita, fontSize: tamano / 4.5 }}>
        LOGO
      </Text>
    </View>
  );
}