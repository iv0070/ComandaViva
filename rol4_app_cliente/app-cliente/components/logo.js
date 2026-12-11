import { Image } from 'expo-image';
import { LOGO } from '../estilos/tema';

//logo animado del gato
export default function Logo({ tamano = 170 }) {
  return (
    <Image
      source={LOGO}
      style={{ width: tamano, height: tamano }}
      contentFit="contain"
    />
  );
}