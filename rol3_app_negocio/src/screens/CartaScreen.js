import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colores } from '../styles/theme';

export default function CartaScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.tarjeta}>
        <Text style={styles.marca}>ComandaViva</Text>
        <Text style={styles.title}>La Carta — Rol 3</Text>
        <Text style={styles.subtitulo}>
          Pide desde la fila, recoge sin fila
        </Text>

        <TouchableOpacity
          style={styles.boton}
          onPress={() => navigation.navigate('Administracion')}
        >
          <Text style={styles.botonTexto}>Ir a Administración</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colores.fondo,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  tarjeta: {
    width: '100%',
    backgroundColor: colores.tarjeta,
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: colores.borde,
    alignItems: 'center',
  },
  marca: {
    fontSize: 14,
    fontWeight: '700',
    color: colores.estacion,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 6,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colores.textoOscuro,
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 14,
    fontStyle: 'italic',
    color: colores.textoSecundario,
    marginBottom: 24,
    textAlign: 'center',
  },
  boton: {
    backgroundColor: colores.acento,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 24,
    width: '100%',
    alignItems: 'center',
  },
  botonTexto: {
    color: colores.acentoTexto,
    fontWeight: 'bold',
    fontSize: 15,
  },
});