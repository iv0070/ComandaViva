import { View, Text } from 'react-native';
import BotonAtras from '../components/BotonAtras';

//pantalla de historial aqui despues van los pedidos anteriores
//por ahora solo tiene el boton atras
export default function HistorialScreen({ atras }) {
  return (
    <View style={{ gap: 10 }}>
      <BotonAtras atras={atras} />
      <Text style={{ fontSize: 22 }}>Historial</Text>
    </View>
  );
}