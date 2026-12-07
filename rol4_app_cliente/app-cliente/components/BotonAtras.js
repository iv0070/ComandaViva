import { Pressable, Text } from 'react-native';

//este es mi boton de atras propio (no uso el de react navigation)
//recibe la funcion atras que viene desde App.js
export default function BotonAtras({ atras }) {
  return (
    //pressable es un boton que se puede tocar
    <Pressable
      onPress={atras}
      style={{ padding: 10, backgroundColor: '#ddd', alignSelf: 'flex-start', marginBottom: 15 }}
    >
      <Text>{'< Atras'}</Text>
    </Pressable>
  );
}