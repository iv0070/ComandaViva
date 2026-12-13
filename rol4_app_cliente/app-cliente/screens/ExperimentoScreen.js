//useState guarda datos que al cambiar hacen que la pantalla se actualice
import { useState } from 'react';
//View es la cajita, Text el texto, Pressable un boton, ScrollView deja bajar con el dedo
import { View, Text, Pressable, ScrollView } from 'react-native';
//mi cola enlazada de la carpeta estructuras (si el nombre o la ruta es otro, cambiar esta linea)
import ColaEnlazada from '../estructuras/ColaEnlazada';
import { correrExperimento } from '../experimento/medir';
//el color del boton de experimento
//los colores de mi app
import { colores } from '../estilos/tema';

//pantalla del experimento big o: compara dequeue de mi cola enlazada contra shift de un arreglo
export default function ExperimentoScreen() {
  //aqui guardo las filas de la tabla
  const [filas, setFilas] = useState([]);
  //true mientras esta midiendo
  const [midiendo, setMidiendo] = useState(false);

  //al tocar el boton corro el experimento
  const correr = () => {
    setMidiendo(true);
    //el setTimeout deja que se dibuje el texto Midiendo antes de empezar
    setTimeout(() => {
      setFilas(correrExperimento(ColaEnlazada));
      setMidiendo(false);
    }, 100);
  };

  //el tiempo mas grande, sirve para calcular el largo de las barras
  const maximo = Math.max(0.001, ...filas.flatMap((f) => [f.enlazada, f.arreglo]));

  //dibuja una barra con su nombre y su tiempo
  const barra = (nombre, ms, color) => (
    <View style={{ marginBottom: 6 }}>
      <Text>{nombre}: {ms.toFixed(3)} ms</Text>
      <View style={{ height: 14, width: `${Math.max(1, (ms / maximo) * 100)}%`, backgroundColor: color }} />
    </View>
  );

  return (
    <ScrollView contentContainerStyle={{ padding: 20, paddingTop: 50 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 6 }}>Experimento Big O</Text>
      <Text style={{ marginBottom: 14 }}>
        Tiempo para sacar 500 elementos del frente de la cola.
      </Text>

      <Pressable
        onPress={correr}
        disabled={midiendo}
             style={{ backgroundColor: '#d4a017', padding: 12, borderRadius: 8, marginBottom: 18 }}
      >
        <Text style={{ color: 'white', textAlign: 'center' }}>
          {midiendo ? 'Midiendo...' : 'Correr experimento'}
        </Text>
      </Pressable>

      {/* una seccion por cada tamano de n */}
      {filas.map((f) => (
        <View key={f.n} style={{ marginBottom: 14 }}>
          <Text style={{ fontSize: 18, fontWeight: 'bold' }}>n = {f.n}</Text>
          {barra('ColaEnlazada dequeue O(1)', f.enlazada, '#1f6f8b')}
          {barra('Arreglo shift O(n)', f.arreglo, '#c2410c')}
        </View>
      ))}
    </ScrollView>
  );
}