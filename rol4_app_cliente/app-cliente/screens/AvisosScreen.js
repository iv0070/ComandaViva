import { useState } from 'react';
import { View, Text } from 'react-native';
//expo-image dibuja mejor los gif animados
import { Image } from 'expo-image';
import BotonAtras from '../components/BotonAtras';
import BotonApp from '../components/BotonApp';
import { colores, fuentes } from '../estilos/tema';

//estos son los 3 avisos que pide el contrato y en el orden en que llegan
const AVISOS = [
  'Recibido: la caja registro el pedido',
  'En preparacion: la cocina empezo a prepararlo',
  'Listo para recoger: el pedido esta completo',
];

//bandeja de avisos
//usa la colaenlazada que viene de App.js (por eso se llama avisos)
export default function AvisosScreen({ atras, avisos, refrescar }) {
  // aqui guardo el ultimo aviso que se leyo para mostrarlo
  const [leido, setLeido] = useState('Todavia no has leido ningun aviso');

  //mete los 3 avisos a la cola con enqueue
  const simularPedido = () => {
    AVISOS.forEach((aviso) => avisos.enqueue(aviso));
    //refresco para que se vea la lista nueva
    refrescar();
  };

  //saca el aviso que lleva mas tiempo esperando
  const leerSiguiente = () => {
    //dequeue lanza error si la cola esta vacia, asi que reviso antes de sacar
    if (avisos.estaVacia()) {
      setLeido('No hay avisos pendientes');
      return;
    }
    setLeido(avisos.dequeue());
    refrescar();
  };

  return (
    <View>
      <BotonAtras atras={atras} />

      <Text style={{ fontFamily: fuentes.cursiva, fontSize: 32, color: colores.durazno, marginBottom: 4 }}>
        Bandeja de avisos
      </Text>

      {/*tamano() dice cuantos avisos hay esperando */}
      <Text style={{ fontFamily: fuentes.elegante, fontSize: 16, color: colores.crema, marginBottom: 14 }}>
        Avisos pendientes: {avisos.tamano()}
      </Text>

      {/*mostrar() devuelve un arreglo y con map dibujo cada aviso como tarjeta */}
      {avisos.mostrar().map((aviso, i) => (
        <View
          key={i}
          style={{
            backgroundColor: colores.crema,
            borderRadius: 20,
            padding: 14,
            marginBottom: 10,
          }}
        >
          <Text style={{ fontFamily: fuentes.moderna, fontSize: 15, color: colores.chocolate }}>
            {i + 1}. {aviso}
          </Text>
        </View>
      ))}

      <View style={{ marginTop: 6 }}>
        <BotonApp texto="Simular pedido (llegan 3 avisos)" onPress={simularPedido} />
        <BotonApp texto="Leer siguiente aviso" onPress={leerSiguiente} tipo="secundario" />
      </View>

      {/*caja donde se ve el ultimo aviso leido */}
      <View
        style={{
          backgroundColor: colores.terracota,
          borderRadius: 20,
          padding: 14,
          marginTop: 4,
        }}
      >
        <Text style={{ fontFamily: fuentes.sencilla, fontSize: 14, color: colores.crema }}>
          Ultimo leido: {leido}
        </Text>
      </View>

      {/*los gatitos panaderos animados, es un gif de la carpeta assets, va abajo para que no se vea vacio */}
      <Image
        source={require('../assets/gato_avisos.gif')}
        style={{ width: 300, height: 200, alignSelf: 'center', marginTop: 16 }}
        contentFit="contain"
      />
    </View>
  );
}