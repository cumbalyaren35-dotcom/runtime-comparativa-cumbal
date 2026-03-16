
El archivo `estudiantes.csv` contiene 1000 registros de estudiantes con tres notas cada uno.


# Tabla comparativa de runtimes

| Criterio                           | Node.js             | Deno                 | Bun         |
|------------------------------------|---------------------|----------------------|-------------|
| Tiempo de ejecución (ms)           |    3.16             |    3.39              | 10.95       |
| Líneas de código                   | 63                  | 61                   | 57          |
| Requiere package.json              | Sí                  | No                   | Sí          |
| TypeScript nativo                  | No                  | Sí                   | Sí          |
| Permisos explícitos                | No                  | Sí                   | No          |
| Dificultad de configuración (1–10) | 3                   | 4                    | 4           |
| Syntax destacada                   | fs.readFileSync()   | Deno.readTextFile()  | Bun.file()  |
| ¿Lo usarías en producción?         | Sí                  | Sí                   | Sí          |

# Diferencias observadas

### Node.js
Node utiliza el módulo **fs** para leer y escribir archivos. Es el runtime más maduro y tiene el ecosistema más grande gracias a npm.

### Deno
Deno incluye soporte nativo para TypeScript y requiere **permisos explícitos** para acceder al sistema de archivos, lo cual mejora la seguridad.

### Bun
Bun es un runtime moderno enfocado en **alto rendimiento**. Incluye herramientas integradas y suele ejecutar scripts más rápido que Node y Deno.



### 1. ¿Cuál runtime fue más fácil de configurar y por qué?

Node.js fue el más sencillo de configurar porque ya es el entorno más conocido y tiene una instalación muy común en el desarrollo web. Además, no requiere permisos especiales para ejecutar scripts.


### 2. ¿Qué diferencia de rendimiento encontraste?

En las pruebas realizadas con 1000 registros, Node.js fue el runtime más rápido, seguido por Deno y finalmente bun. La diferencia no es extremadamente grande con un dataset pequeño, pero podría ser más notable con grandes volúmenes de datos.



### 3. Si empezaras un proyecto nuevo, ¿qué runtime elegirías?

Elegiría Node.js para un proyecto en producción debido a su madurez, estabilidad y enorme ecosistema de librerías ademas de ser el más compatible con el resto de aplicaciones y ecosistemas existentes. Sin embargo, deno es una alternativa muy interesante por su velocidad y herramientas integradas.



# Conclusión

Cada runtime tiene ventajas específicas:

*Node.js*: ecosistema más grande y estable.
*Deno*: mayor seguridad y soporte nativo de TypeScript.
*Bun*: herramientas integradas.

