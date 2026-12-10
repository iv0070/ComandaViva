import { View, Text, Button } from 'react-native';
import BotonAtras from '../components/BotonAtras';

//pantalla de mi pedido aqui despues va lo que el cliente pidio
//tiene el boton atras y un boton para ver el estado
export default function MiPedidoScreen({ atras, irA }) {
  return (
    <View style={{ gap: 10 }}>
      <BotonAtras atras={atras} />
      <Text style={{ fontSize: 22 }}>Mi pedido</Text>
      <Button title="Ver estado del pedido" onPress={() => irA('Estado')} />
    </View>
  );
}