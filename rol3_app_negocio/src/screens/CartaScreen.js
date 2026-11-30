import { View, Text, Button, StyleSheet } from 'react-native';

export default function CartaScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>La Carta</Text>
      <Button
        title="Ir a Administración"
        onPress={() => navigation.navigate('Administracion')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 20 },
});