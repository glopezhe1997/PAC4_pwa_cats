# Ejercicio 3
**a)**¿Qué son los interceptores?
Los interceptores són funciones que se situan entre el `HttpClient` y el server que te permiten manejar la solicitud, afectando el contenido e incluso el flujo de ella y su respuesta.  

Algunos de los patrones pueden ser los siguientes:
* Añadir cabeceras de autenticación a las peticiones salientes a una API concreta.
* Reintentar peticiones fallidas con un backoff exponencial.
* Almacenamiento en caché de respuestas durante un periodo de tiempo, o hasta que sean invalidadas por mutaciones.
* Personalizar el análisis sintáctico de las respuestas.
* Medir los tiempos de respuesta del servidor y registrarlos.
* Accionamiento de elementos de la interfaz de usuario, como un spinner de carga, mientras las operaciones de red están en curso.
* Recopilar y procesar por lotes las peticiones realizadas dentro de un plazo determinado.
* Fallar automáticamente las peticiones después de un plazo o tiempo de espera configurable.
* Sondear regularmente el servidor y actualizar los resultados.
--- 

**b)** Analiza la siguiente cadena de operadores de RxJS, explica cada uno de los
pasos que se están desarrollando y explica en qué caso usarías este código:

```TypeScript
this.wines$ = this.searchSubject
    .startWith(this.searchTerm)
    .debounceTime(300)
    .distinctUntilChanged()
    .merge(this.reloadProductsList)
    .switchMap((query) => this.wineService.getWine(this.searchTerm));
```
1. This.searchSubject tal vez es un `sujeto` de búsqueda (puede que una barra de búsqueda) que emite cuando el usuario escribe en el input.
2. startWith devuelve un observable que en el momento que se subscribe, emite de forma síncrona los valores dados en su operador, en este caso this.searchTerm. Nose si serían valores por defecto cuando el usuario no escribe.
3. Añade un `delay` de 300ms.
4. Devuelve un observable que emite todos los valores enviados por el observable si estos són distintos al último valor, es decir, para evitar acciones duplicadas.
5. Combina (merge) los valores del searchSubject con el reloafProductList. Esto no se para que sirve exactamente.
6. Llama al servicio para obtener la lista de Wines en caso de cancelación.

`Caso de uso`: Yo lo usaría en filtros dinámicos y búsquedas reactivas. 