import { useState } from 'react';
import { View, Text, Button, ScrollView } from 'react-native';
import BotonAtras from '../components/BotonAtras';
import { correrPruebas } from '../estructuras/Pruebas';

//pantalla que muestra los resultados de las pruebas de casos limite
export default function PruebasScreen({ atras }) {
  //aqui guardo los resultados, al inicio esta vacio
  const [resultados, setResultados] = useState([]);

  //cuento cuantas pruebas pasaron
  const pasaron = resultados.filter((r) => r.ok).length;

  return (
    <View style={{ flex: 1, gap: 10 }}>
      <BotonAtras atras={atras} />
      <Text style={{ fontSize: 22 }}>Pruebas</Text>
      {/*al tocar el boton se corren las pruebas y se guardan los resultados */}
      <Button title="Correr pruebas" onPress={() => setResultados(correrPruebas())} />
      {/*esto solo se muestra si ya se corrieron las pruebas*/}
      {resultados.length > 0 && (
        <Text>
          Pasaron {pasaron} de {resultados.length}
        </Text>
      )}
      {/*ScrollView es para poder bajar si hay muchas pruebas*/}
      <ScrollView>
        {resultados.map((r, i) => (
          <Text key={i}>
            {r.ok ? 'OK' : 'FALLO'} - {r.nombre}
          </Text>
        ))}
      </ScrollView>
    </View>
  );
}