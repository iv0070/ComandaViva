import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CartaScreen from './src/screens/CartaScreen';
import AdministracionScreen from './src/screens/AdministracionScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Carta">
        <Stack.Screen name="Carta" component={CartaScreen} options={{ title: 'La Carta' }} />
        <Stack.Screen name="Administracion" component={AdministracionScreen} options={{ title: 'Administración' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}