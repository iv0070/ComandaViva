import { useRef, useState } from 'react';
import { View } from 'react-native';
import PilaEnlazada from './estructuras/PilaEnlazada';
import ColaEnlazada from './estructuras/ColaEnlazada';
import MenuScreen from './screens/MenuScreen';
import DetalleScreen from './screens/DetalleScreen';
import MiPedidoScreen from './screens/MiPedidoScreen';
import EstadoScreen from './screens/EstadoScreen';
import HistorialScreen from './screens/HistorialScreen';
import AvisosScreen from './screens/AvisosScreen';
import PruebasScreen from './screens/PruebasScreen';

export default function App() {
  //uso useRef para que la pila y la cola no se reinicien cada vez que la app se vuelve a dibujar
  //la pila guarda las pantallas por las que voy pasando (sirve para el boton atras)
  const historial = useRef(new PilaEnlazada());
  //la cola guarda los avisos en el orden en que llegan
  const avisos = useRef(new ColaEnlazada());

  //pantalla guarda en cual pantalla estoy ahorita y empiezo en el menu
  const [pantalla, setPantalla] = useState('Menu');

  //este contador solo sirve para obligar a que la pantalla se dibuje otra vez
  // porque la pila y la cola cambian por dentro y react no se da cuenta solo
  const [, setContador] = useState(0);
  const refrescar = () => setContador((c) => c + 1);

  //para ir a otra pantalla- primero guardo la actual en la pila y luego cambio
  const irA = (nueva) => {
    historial.current.push(pantalla);
    setPantalla(nueva);
  };

  //para volver saco de la pila la ultima pantalla y me voy a esa
  const atras = () => {
    // si la pila esta vacia no hay a donde volver
    if (!historial.current.estaVacia()) {
      setPantalla(historial.current.pop());
    }
  };

  //stas cosas se las paso a todas las pantallas
  const props = { irA, atras, avisos: avisos.current, refrescar };

  //segun el nombre de la pantalla escojo cual mostrar
  let contenido;
  switch (pantalla) {
    case 'Detalle':
      contenido = <DetalleScreen {...props} />;
      break;
    case 'MiPedido':
      contenido = <MiPedidoScreen {...props} />;
      break;
    case 'Estado':
      contenido = <EstadoScreen {...props} />;
      break;
    case 'Historial':
      contenido = <HistorialScreen {...props} />;
      break;
    case 'Avisos':
      contenido = <AvisosScreen {...props} />;
      break;
    case 'Pruebas':
      contenido = <PruebasScreen {...props} />;
      break;
    default:
      //si no es ninguna de las de arriba muestro el menu
      contenido = <MenuScreen {...props} />;
  }

  return <View style={{ flex: 1, paddingTop: 50, paddingHorizontal: 20 }}>{contenido}</View>;
}
