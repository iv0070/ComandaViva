import { View, Text, Image } from 'react-native';
import { colores, fuentes, LOGO } from '../estilos/tema';

//muestra el logo: el gato chef dentro de un circulo claro
//si algun dia LOGO es null vuelve a salir el circulo con la palabra LOGO
export default function Logo({ tamano = 56 }) {
  if (LOGO !== null) {
    return (
      <View
        style={{
          width: tamano,
          height: tamano,
          borderRadius: tamano / 2,
          backgroundColor: '#FFFFFF',
          borderWidth: 2,
          borderColor: colores.durazno,
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        <Image
          source={LOGO}
          style={{ width: tamano * 0.85, height: tamano * 0.85 }}
          resizeMode="contain"
        />
      </View>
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