import PilaEnlazada from './PilaEnlazada';
import ColaEnlazada from './ColaEnlazada';

//corre todas las pruebas y devuelve una lista
//cada prueba guarda nombre lo esperado lo que recibe y si paso (ok)
export function correrPruebas() {
  const resultados = [];

  //compara lo esperado con lo obtenido (los pasa a texto para compararlos facil)
  const probar = (nombre, esperado, obtenido) => {
    resultados.push({
      nombre,
      esperado,
      obtenido,
      ok: String(esperado) === String(obtenido),
    });
  };

  //ejecuta una funcion y dice si lanzo error o no
  const lanza = (fn) => {
    try {
      fn();
    } catch (e) {
      return 'error';
    }
    return 'sin error';
  };

  //pruebs sde la pila
  const p = new PilaEnlazada();

  // casos limite con la pila vacia
  probar('pila nueva esta vacia', true, p.estaVacia());
  probar('tamano de pila vacia', 0, p.tamano());
  probar('pop en pila vacia', 'error', lanza(() => p.pop()));
  probar('peek en pila vacia', null, p.peek());
  probar('mostrar en pila vacia', '', p.mostrar().join(','));
  //la pila enlazada crece sin limite por eso no se puede llenar
  probar('pila llena', 'No aplica: estructura dinamica', 'No aplica: estructura dinamica');

  //con un solo elemento
  p.push('a');
  probar('tamano con un push', 1, p.tamano());
  probar('peek devuelve el dato', 'a', p.peek());
  probar('peek no saca el dato', 1, p.tamano());

  //con varios elementos, el orden es LIFO
  p.push('b');
  p.push('c');
  probar('mostrar de la cima a la base', 'c,b,a', p.mostrar().join(','));
  probar('pop saca el ultimo que entro', 'c', p.pop());
  probar('tamano baja a 2', 2, p.tamano());

  //vaciar la pila a mano
  p.pop();
  p.pop();
  probar('pila queda vacia', true, p.estaVacia());
  probar('pop extra en pila vacia', 'error', lanza(() => p.pop()));
  probar('tamano sigue en 0', 0, p.tamano());

  //probar destruir y volver a usar la pila
  p.push(1);
  p.push(2);
  p.destruir();
  probar('destruir deja la pila vacia', true, p.estaVacia());
  p.push('z');
  probar('la pila sirve despues de destruir', 'z', p.peek());

  //pruebas de la cola
  const q = new ColaEnlazada();

  //casos limite con la cola vacia
  probar('cola nueva esta vacia', true, q.estaVacia());
  probar('tamano de cola vacia', 0, q.tamano());
  probar('dequeue en cola vacia', 'error', lanza(() => q.dequeue()));
  probar('front en cola vacia', null, q.front());
  probar('mostrar en cola vacia', '', q.mostrar().join(','));
  //igual que la pila la cola enlazada no tiene capacidad fija
  probar('cola llena', 'No aplica: estructura dinamica', 'No aplica: estructura dinamica');

  // con un solo elemento
  q.enqueue('x');
  probar('tamano con un enqueue', 1, q.tamano());
  probar('front devuelve el dato', 'x', q.front());
  probar('front no saca el dato', 1, q.tamano());

  //con varios elementos el orden es FIFO 
  q.enqueue('y');
  q.enqueue('w');
  probar('mostrar del frente al final', 'x,y,w', q.mostrar().join(','));
  probar('dequeue saca el primero que entro', 'x', q.dequeue());
  probar('front ahora es y', 'y', q.front());

  //vaciar la cola
  q.dequeue();
  q.dequeue();
  probar('cola queda vacia', true, q.estaVacia());

  //caso limite- meter un dato despues de que quedo vacia
  q.enqueue('nuevo');
  probar('enqueue despues de vaciar', 'nuevo', q.front());
  q.dequeue();
  probar('un solo elemento entra y sale', true, q.estaVacia());
  probar('dequeue extra en cola vacia', 'error', lanza(() => q.dequeue()));

  //probar destruir
  q.enqueue(1);
  q.enqueue(2);
  q.destruir();
  probar('destruir deja la cola vacia', true, q.estaVacia());
  probar('tamano despues de destruir', 0, q.tamano());

  return resultados;
}