import { View, Text, Button } from 'react-native';

//pantalla del menu es la primera que sale
//desde aqui se puede ir a las demas pantallas con irA
export default function MenuScreen({ irA }) {
  return (
    <View style={{ gap: 10 }}>
      <Text style={{ fontSize: 22, marginBottom: 10 }}>Menu</Text>
      <Button title="Ver detalle de un plato" onPress={() => irA('Detalle')} />
      <Button title="Historial" onPress={() => irA('Historial')} />
      <Button title="Bandeja de avisos" onPress={() => irA('Avisos')} />
      <Button title="Pruebas de las estructuras" onPress={() => irA('Pruebas')} />
    </View>
  );
}