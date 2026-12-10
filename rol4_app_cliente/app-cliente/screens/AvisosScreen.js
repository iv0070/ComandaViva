import { useState } from 'react';
import { View, Text, Button } from 'react-native';
import BotonAtras from '../components/BotonAtras';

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

  // 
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
    <View style={{ gap: 10 }}>
      <BotonAtras atras={atras} />
      <Text style={{ fontSize: 22 }}>Bandeja de avisos</Text>
      {/*tamano() dice cuantos avisos hay esperando */}
      <Text>Avisos pendientes: {avisos.tamano()}</Text>
      {/*mostrar() devuelve un arreglo y con map dibujo cada aviso */}
      {avisos.mostrar().map((aviso, i) => (
        <Text key={i}>
          {i + 1}. {aviso}
        </Text>
      ))}
      <Button title="Simular pedido (llegan 3 avisos)" onPress={simularPedido} />
      <Button title="Leer siguiente aviso" onPress={leerSiguiente} />
      <Text style={{ marginTop: 10 }}>Ultimo leido: {leido}</Text>
    </View>
  );
}