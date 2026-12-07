import PilaEnlazada from './PilaEnlazada';
import ColaEnlazada from './ColaEnlazada';

//esta funcion corre todas las pruebas y devuelve una lista
//cada prueba tiene un nombre y un ok (true si paso false si fallo)
export function correrPruebas() {
  const resultados = [];

  //funcion chiquita para no repetir codigo en cada prueba
  const probar = (nombre, condicion) => {
    resultados.push({ nombre, ok: condicion });
  };

  //pruebas de la pila
  const p = new PilaEnlazada();

  //casos limite con la pila vacia
  probar('pila nueva esta vacia', p.estaVacia() === true);
  probar('tamano de pila vacia es 0', p.tamano() === 0);
  probar('pop en pila vacia da null', p.pop() === null);
  probar('peek en pila vacia da null', p.peek() === null);
  probar('mostrar en pila vacia da arreglo vacio', p.mostrar().length === 0);

  //con un solo elemento
  p.push('a');
  probar('push de un dato, tamano 1', p.tamano() === 1);
  probar('peek da a y no lo saca', p.peek() === 'a' && p.tamano() === 1);

  //con varios elementos, el orden tiene que ser LIFO
  p.push('b');
  p.push('c');
  probar('mostrar va de la cima a la base', p.mostrar().join(',') === 'c,b,a');
  probar('pop saca primero el ultimo (c)', p.pop() === 'c');
  probar('despues de pop el tamano baja a 2', p.tamano() === 2);

  //vaciar la pila a mano y probar que sigue bien
  p.pop();
  p.pop();
  probar('pila vuelve a quedar vacia', p.estaVacia() === true);
  probar('pop extra sigue dando null y tamano 0', p.pop() === null && p.tamano() === 0);

  //probar destruir y que la pila se pueda volver a usar
  p.push(1);
  p.push(2);
  p.destruir();
  probar('destruir deja la pila vacia', p.estaVacia() && p.tamano() === 0);
  p.push('z');
  probar('la pila sirve despues de destruir', p.peek() === 'z');

  //pruebas de la cola
  const q = new ColaEnlazada();

  //casos limite con la cola vacia
  probar('cola nueva esta vacia', q.estaVacia() === true);
  probar('tamano de cola vacia es 0', q.tamano() === 0);
  probar('dequeue en cola vacia da null', q.dequeue() === null);
  probar('front en cola vacia da null', q.front() === null);
  probar('mostrar en cola vacia da arreglo vacio', q.mostrar().length === 0);

  //con un solo elemento
  q.enqueue('x');
  probar('enqueue de un dato, tamano 1', q.tamano() === 1);
  probar('front da x y no lo saca', q.front() === 'x' && q.tamano() === 1);

  //con varios elementos, el orden tiene que ser FIFO
  q.enqueue('y');
  q.enqueue('w');
  probar('mostrar va del frente al final', q.mostrar().join(',') === 'x,y,w');
  probar('dequeue saca primero el primero (x)', q.dequeue() === 'x');
  probar('front ahora es y', q.front() === 'y');

  //vaciar la cola
  q.dequeue();
  q.dequeue();
  probar('cola vuelve a quedar vacia', q.estaVacia() === true);

  //caso limite importante: meter un dato despues de que la cola quedo vacia
  q.enqueue('nuevo');
  probar('enqueue despues de vaciar funciona', q.front() === 'nuevo' && q.tamano() === 1);
  q.dequeue();
  probar('un solo elemento entra y sale bien', q.estaVacia() && q.dequeue() === null);

  //probar destruir
  q.enqueue(1);
  q.enqueue(2);
  q.destruir();
  probar('destruir deja la cola vacia', q.estaVacia() && q.tamano() === 0);

  return resultados;
}