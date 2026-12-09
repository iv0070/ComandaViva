import { Pressable, Text } from 'react-native';
import { colores, fuentes } from '../estilos/tema';

// boton con el estilo de la app lo uso en avisos y pruebas
// tipo "principal"es durazno y tipo "secundario" es crema con borde
export default function BotonApp({ texto, onPress, tipo = 'principal' }) {
  const principal = tipo === 'principal';

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        backgroundColor: principal ? colores.durazno : colores.crema,
        borderRadius: 24,
        paddingVertical: 14,
        paddingHorizontal: 22,
        alignItems: 'center',
        marginBottom: 12,
        opacity: pressed ? 0.8 : 1,
      })}
    >
      <Text style={{ fontFamily: fuentes.moderna, fontSize: 16, color: colores.chocolate }}>
        {texto}
      </Text>
    </Pressable>
  );
}