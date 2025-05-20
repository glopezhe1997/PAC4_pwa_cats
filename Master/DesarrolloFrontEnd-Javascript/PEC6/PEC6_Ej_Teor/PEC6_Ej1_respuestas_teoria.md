# Ejercicio 1
**a)** ¿Cuál es la función de los componentes y servicios? (i.e. cuándo se debe utilizar cada uno de ellos)
Los componentes se encargan de la **presentación** y la **interacción** con el usuario. Son responsables de mostrar los datos en la **interfaz**, capturar **eventos** del usuario y comunicarse con el **modelo**. 

En resumen, se enfocan en la capa visual de la aplicación. Mientras que los servicios manejan la lógica de negocio de nuestra aplicación, es decir, recuperar datos del servidor o conectarse con una API, encapsular lógica de la aplicación que no es única de un componente y compartir datos entre componentes.

Algun ejemplos de cuando usar cada uno sería:
* **Componentes:** Mostrar una lista de productos y permitir al usuario hacer click para ver detalles, o agregar al carrito.
* **Servicio:** Lógica de agregar, eliminar, editar productos de una aplicación

**b)** ¿Qué es la <<inyección de dependencias>>? ¿Para qué sirve el decorador @Injectable?
La inyección de dependencias es un patrón de diseño que permite a una clase recibir las instancias de los objetos que necesita (sus dependencias) desde el exterior, en lugar de crearlas por sí misma. Esto hace que el código sea más modular, reutilizable y fácil de probar, ya que las clases no están acopladas directamente a sus dependencias.

El decorador **@Injectable** se utiliza para marcar una clase como inyectable, es decir, para que Angular pueda crear e inyectar su instancia como un servicio. Este decorador proporciona los metadatos necesarios para que el sistema de inyección de dependencias de Angular lo reconozca y pueda ser inyectado como dependencia.

**c)** Explica los siguientes conceptos de la programación reactiva que se usan en RxJS:
* **Observable:** Fuente de datos que emiten valor a lo largo del tiempo, ya sea por la interacción del usuario, respuesta de una API o valores periódicos. Es una promesa pero que puede emitir más de un valor
* **Subscription:** Representa la *subsricpión* a un observable, es decir, en el momento que te subscribes empiezas a obtener los datos. Tiene un **método** importante llamada **unsubscribe()** que se encarga de deshechar la subsripción.
* **Operators:** Los Operators son funciones que permiten transformar, filtrar, combinar o manipular los valores que emite un Observable. Hay diferentes tipos de operadores como de tubería, de creación, y personalizados.
* **Subject:** Un Sujeto RxJS es un tipo especial de Observable que permite la multidifusión de valores a muchos Observadores. Mientras los Observables simples son de monodifusión (cada Observador suscrito es propietario de una ejecución independiente del Observable), los Sujetos son de multidifusión.
* **Schedulers:** Los Schedulers controlan cuándo y en qué contexto se ejecutan los Observables y sus operadores. Ejemplos: asyncScheduler, queueScheduler, asapScheduler

**d)** ¿Cuál es la diferencia entre promesas y observables?
La principal diferencia es que las promesas solo pueden emitir un valor como respuesta, mientras que los observables pueden emitir más de uno. Además, en los observables no los recibes hasta que estás subscrito y no dejas de recibirls hasta que llamas al método **unsuscribe()**, cosa que con las promesas no existe. Además, en los observables existen los operadores que añaden complejidad puedes controlar con **schedulers** cuando se se ejecutan los observables.

**e)** ¿Cuál es la función de la tubería (pipe) async?
La tubería async (| async) en Angular se utiliza en las plantillas HTML para suscribirse automáticamente a un Observable o una Promesa, obtener su valor y mostrarlo en la vista.