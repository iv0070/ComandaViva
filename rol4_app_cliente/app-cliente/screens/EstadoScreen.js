import { View, Text } from 'react-native';
import BotonAtras from '../components/BotonAtras';

//pantalla de estado aqui despues va como va el pedido
//por ahora solo tiene el boton atras
export default function EstadoScreen({ atras }) {
  return (
    <View style={{ gap: 10 }}>
      <BotonAtras atras={atras} />
      <Text style={{ fontSize: 22 }}>Estado</Text>
    </View>
  );
}