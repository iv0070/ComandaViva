import { Pressable, Text } from 'react-native';
import { colores, fuentes } from '../estilos/tema';

//boton atras propio llama a la funcion atras que viene de App.js
export default function BotonAtras({ atras }) {
  return (
    <Pressable
      onPress={atras}
      style={{
        backgroundColor: colores.durazno,
        paddingVertical: 8,
        paddingHorizontal: 18,
        borderRadius: 20,
        alignSelf: 'flex-start',
        marginBottom: 15,
      }}
    >
      <Text style={{ color: colores.chocolate, fontFamily: fuentes.sencillaNegrita }}>{'‹ Atrás'}</Text>
    </Pressable>
  );
}