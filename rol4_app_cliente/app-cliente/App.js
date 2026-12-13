
//useRef guarda cosas que no se borran cuando la pantalla se redibuja
//useState guarda datos que al cambiar hacen que la pantalla se actualice
import { useRef, useState } from 'react';
//View es como un div de html es la cajita donde pongo todo
import { View } from 'react-native';
//useFonts sirve para cargar las fuentes que instale
import { useFonts } from 'expo-font';
//las 4 familias de fuentes del diseno (cursiva, elegante, moderna y sencilla)
import { DancingScript_700Bold } from '@expo-google-fonts/dancing-script';
import { CormorantGaramond_500Medium_Italic } from '@expo-google-fonts/cormorant-garamond';
import { Montserrat_600SemiBold, Montserrat_700Bold } from '@expo-google-fonts/montserrat';
import { Poppins_400Regular, Poppins_600SemiBold } from '@expo-google-fonts/poppins';
//mis estructuras de datos hechas con nodos
import PilaEnlazada from './estructuras/PilaEnlazada';
import ColaEnlazada from './estructuras/ColaEnlazada';
//el texto de menu.txt (esta guardado dentro de un archivo js)
import menuTexto from './datos/menuTexto';
//funcion que convierte ese texto en una lista de platos
import { leerMenu } from './utils/leerArchivos';
//los colores de la paleta
import { colores } from './estilos/tema';
//todas las pantallas de la app
import MenuScreen from './screens/MenuScreen';
import DetalleScreen from './screens/DetalleScreen';
import MiPedidoScreen from './screens/MiPedidoScreen';
import EstadoScreen from './screens/EstadoScreen';
import HistorialScreen from './screens/HistorialScreen';
import AvisosScreen from './screens/AvisosScreen';
import PruebasScreen from './screens/PruebasScreen';
// pantalla del experimento big o, compara mi cola enlazada contra una cola de arreglo con shift
import ExperimentoScreen from './screens/ExperimentoScreen';

// DATOS DEL MENU
//convierto el texto de menu.txt en una lista de platos (una sola vez)
//lo hago afuera de App para que no se repita cada vez que la pantalla se redibuja
const menu = leerMenu(menuTexto);

// COMPONENTE PRINCIPAL
// App es la pantalla "jefe": guarda los datos y decide cual pantalla se muestra

export default function App() {
  //fuentes 
  //cargo las fuentes hasta que no estan listas no se dibuja nada
  //fuentesListas es true cuando ya terminaron de cargar
  const [fuentesListas] = useFonts({
    DancingScript_700Bold,
    CormorantGaramond_500Medium_Italic,
    Montserrat_600SemiBold,
    Montserrat_700Bold,
    Poppins_400Regular,
    Poppins_600SemiBold,
  });

  //estructuras de datos
  //la pila guarda las pantallas por las que voy pasando (sirve para el boton atras)
  //uso useRef para que no se reinicie cada vez que la app se vuelve a dibujar
  const historial = useRef(new PilaEnlazada());
  //la cola guarda los avisos en el orden en que llegan
  const avisos = useRef(new ColaEnlazada());

  //estados (datos que cambian) 
  //pantalla guarda en cual pantalla estoy ahorita, empiezo en el menu
  const [pantalla, setPantalla] = useState('Menu');
  //plato que el cliente toco en el menu (lo usa la pantalla de detalle)
  const [platoElegido, setPlatoElegido] = useState(null);
  //platos que el cliente va agregando a su pedido
  const [pedido, setPedido] = useState([]);
  //pedidos que el cliente ya confirmo (el mas nuevo va primero)
  const [historialPedidos, setHistorialPedidos] = useState([]);

  //este contador solo sirve para obligar a que la pantalla se dibuje otra vez
  //porque la pila y la cola cambian por dentro y react no se da cuenta solo
  // el guion bajo es porque no necesito leer el valor, solo cambiarlo)
  const [, setContador] = useState(0);
  const refrescar = () => setContador((c) => c + 1);

  //navegacion con mi pila

  //para ir a otra pantalla primero guardo la actual en la pila y luego cambio
  const irA = (nueva) => {
    historial.current.push(pantalla);
    setPantalla(nueva);
  };

  //para volver saco de la pila la ultima pantalla y me voy a esa
  const atras = () => {
    //si la pila esta vacia no hay a donde volver (pop lanzaria error)
    if (!historial.current.estaVacia()) {
      setPantalla(historial.current.pop());
    }
  };

  //funciones del pedido

  //agrega un plato al pedido
  //los tres puntos copian los platos que ya habia y luego agrego el nuevo
  const agregarAlPedido = (plato) => {
    setPedido([...pedido, plato]);
  };

  //quita del pedido el plato que esta en esa posicion
  //filter deja todos los platos menos el de esa posicion
  const quitarDelPedido = (posicion) => {
    setPedido(pedido.filter((_, i) => i !== posicion));
  };

  //confirma el pedido: lo guarda en el historial y mete los avisos a la cola
  //segun el contrato, Recibido y En preparacion los genera la propia app
  const confirmarPedido = () => {
    // si no hay platos no hago nada
    if (pedido.length === 0) return;
    // sumo los precios de todos los platos
    const total = pedido.reduce((suma, p) => suma + p.precio, 0);
    // guardo el pedido nuevo arriba de la lista del historial
    setHistorialPedidos([
      { numero: historialPedidos.length + 1, platos: pedido, total },
      ...historialPedidos,
    ]);
    //meto los dos avisos a la cola en el orden en que deben salir
    avisos.current.enqueue('Recibido: la caja registró el pedido');
    avisos.current.enqueue('En preparación: la cocina empezó a prepararlo');
    //dejo el pedido vacio para que el cliente pueda hacer otro
    setPedido([]);
    //me voy a la pantalla de estado
    irA('Estado');
  };

  //repite un pedido viejo: lo carga como pedido actual y se va a mi pedido
  const repetirPedido = (platos) => {
    setPedido(platos);
    irA('MiPedido');
  };

  //datos que se le pasan a las pantallas:
  // junto todo en un solo objeto para pasarlo facil a cualquier pantalla
  // (cada pantalla agarra solo lo que necesita)
  const props = {
    irA,
    atras,
    avisos: avisos.current,
    refrescar,
    menu,
    platoElegido,
    setPlatoElegido,
    pedido,
    agregarAlPedido,
    quitarDelPedido,
    confirmarPedido,
    historialPedidos,
    repetirPedido,
  };

  //dibujar la app:

  //si las fuentes no han cargado no muestro nada todavia
  if (!fuentesListas) {
    return null;
  }

  //los tres puntos {...props} le pasan todo el objeto props a la pantalla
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
    case 'Experimento':
      //si el nombre de la pantalla es Experimento muestro la pantalla del experimento big o
      contenido = <ExperimentoScreen {...props} />;
      break;
    default:
      //si no es ninguna de las de arriba muestro el menu
      contenido = <MenuScreen {...props} />;
  }

  //el fondo vino va aqui para que todas las pantallas lo tengan
  //paddingTop deja espacio arriba para que no se tape con la barra del celular
  return (
    <View style={{ flex: 1, backgroundColor: colores.vino, paddingTop: 50, paddingHorizontal: 20 }}>
      {contenido}
    </View>
  );
}