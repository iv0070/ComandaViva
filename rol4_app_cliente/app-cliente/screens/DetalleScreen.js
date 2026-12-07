import { View, Text, Button } from 'react-native';
import BotonAtras from '../components/BotonAtras';

//pantalla de detalle aqui despues va a ir la info de un plato
//tiene el boton atras y un boton para ir a mi pedido
export default function DetalleScreen({ atras, irA }) {
  return (
    <View style={{ gap: 10 }}>
      <BotonAtras atras={atras} />
      <Text style={{ fontSize: 22 }}>Detalle</Text>
      <Button title="Ir a Mi pedido" onPress={() => irA('MiPedido')} />
    </View>
  );
}