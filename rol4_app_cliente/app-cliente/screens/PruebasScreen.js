import { useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import BotonAtras from '../components/BotonAtras';
import BotonApp from '../components/BotonApp';
import { correrPruebas } from '../estructuras/Pruebas';
import { colores, fuentes } from '../estilos/tema';

//pantalla que muestra los resultados de las pruebas de casos limite
//cada fila ensena lo esperado y lo obtenido lado a lado
export default function PruebasScreen({ atras }) {
  //aqui guardo los resultados, al inicio esta vacio
  const [resultados, setResultados] = useState([]);

  //cuento cuantas pruebas pasaron
  const pasaron = resultados.filter((r) => r.ok).length;

  return (
    <View style={{ flex: 1 }}>
      <BotonAtras atras={atras} />

      <Text style={{ fontFamily: fuentes.cursiva, fontSize: 32, color: colores.durazno, marginBottom: 10 }}>
        Pruebas
      </Text>

      {/*al tocar el boton se corren las pruebas y se guardan los resultados */}
      <BotonApp texto="Correr pruebas" onPress={() => setResultados(correrPruebas())} />

      {/*esto solo se muestra si ya se corrieron las pruebas */}
      {resultados.length > 0 && (
        <Text style={{ fontFamily: fuentes.moderna, fontSize: 18, color: colores.miel, marginBottom: 10 }}>
          Pasaron {pasaron} de {resultados.length}
        </Text>
      )}

      {/*ScrollView es para poder bajar si hay muchas pruebas*/}
      <ScrollView showsVerticalScrollIndicator={false}>
        {resultados.map((r, i) => (
          <View
            key={i}
            style={{
              backgroundColor: colores.crema,
              borderRadius: 16,
              padding: 12,
              marginBottom: 8,
              // la franja de la izquierda cambia de color si la prueba paso o fallo
              borderLeftWidth: 6,
              borderLeftColor: r.ok ? colores.miel : colores.terracota,
            }}
          >
            <Text style={{ fontFamily: fuentes.moderna, fontSize: 14, color: colores.chocolate }}>
              {r.ok ? 'OK' : 'FALLO'} - {r.nombre}
            </Text>
            <Text style={{ fontFamily: fuentes.sencilla, fontSize: 13, color: colores.vino, marginTop: 2 }}>
              Esperado: {String(r.esperado)} | Obtenido: {String(r.obtenido)}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}