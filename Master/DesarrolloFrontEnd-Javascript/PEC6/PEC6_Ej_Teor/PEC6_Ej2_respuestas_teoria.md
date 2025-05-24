# Ejercicio 2.3
a. ¿Cuál es la diferencia entre definir un servicio usando el decorador @Injectable o @NgModule? Referencia: https://angular.io/guide/providers

- **@Injectable({ providedIn: 'root' })**:
  - Registra automáticamente el servicio en el inyector raíz.
  - Hace que el servicio esté disponible en toda la aplicación sin necesidad de agregarlo al array `providers` de ningún módulo.


- **@NgModule (providers: [...])**:
  - Registra el servicio sólo en el contexto del módulo en el que está declarado.
  - Puede usarse para limitar el ámbito del servicio a un módulo específico.
  - Requiere una gestión manual del array de `providers`.

---

b. ¿Qué otras opciones admiten el decorador @Injectable para la propiedad ProvidedIn? ¿Para qué sirven las otras configuraciones?

El decorador `@Injectable` puede usar otras opciones para `providedIn` a parte de `root`:

-  `'any'`
  - Cada servicio definido con **any** se proporcionará en todos los módulos que se utilice.
  - Permite múltiples instancias en diferentes módulos lazy-loaded.
  - Asegurar de que los módulos individuales no tengan un efecto secundario entre sí.

- `'platform'`
  - Asegura que cada aplicación tiene su propio **root injector**, pero utilizan el mismo **injector platform** cuando hay mas de una ventana abierta.