# Bitácora — Café Origen

## MiniReto 1 — Datos de ventas

### Diccionario de datos

El arreglo `ventas` contiene **12 objetos**, cada uno con **7 propiedades**:

| Propiedad | Tipo | Significado |
|---|---|---|
| `id` | Number | Identificador de la venta. |
| `fecha` | String | Fecha de la venta. |
| `cliente` | String | Código del cliente. |
| `producto` | String | Nombre del producto. |
| `ciudad` | String | Ciudad donde se registró la venta. |
| `cantidad` | Number | Unidades vendidas. |
| `precio` | Number | Precio por unidad. |

**Observaciones:** `Number` es numérico; `String`, texto (incluida `fecha`). `(index)` es la posición en el arreglo, no una propiedad: comienza en 0, así que `ventas[0]` tiene id 1.

### Casos borde y decisiones

1. **Clientes repetidos:** C01 aparece 3 veces; C02 y C03, 2 veces cada uno. Permito varias compras por cliente y calculo el ticket promedio por **venta**, no por cliente.
2. **Cantidad cero:** la venta con id 8 tiene cantidad 0. No aporta dinero ni unidades y la excluyo del ticket promedio; así divido entre 11 ventas válidas en vez de 12.
3. **Ciudades con formatos distintos:** la venta con id 5 tiene `"medellín "`, mientras otras tienen `"Medellín"`. Normalizo ambas ciudades antes de comparar, sin modificar `datos.js`.

---

## MiniReto 2 — Cálculos y pruebas

### Funciones y casos especiales

| Función | Qué hago | Caso especial |
|---|---|---|
| `valorVenta(venta)` | Multiplico `cantidad * precio` sin usar ciclos. | Si la cantidad es 0, devuelve 0. |
| `totalVendido(ventas)` | Recorro las ventas y acumulo `valorVenta` desde 0. | Arreglo vacío: 0. |
| `unidadesVendidas(ventas)` | Recorro las ventas y sumo `cantidad` desde 0. | Arreglo vacío: 0. |
| `ventaMayor(ventas)` | Comparo `valorVenta` y guardo el **objeto completo** de la venta mayor. Inicio sin venta (`null`). | Arreglo vacío: `null`. En empate conservo la primera. |
| `ticketPromedio(ventas)` | Sumo el valor de ventas con `cantidad > 0` y lo divido entre el número de ventas válidas. | Sin ventas válidas: 0, para evitar `NaN`. |
| `normalizar(texto)` | Aplico `trim()`, `toLowerCase()`, `normalize("NFD")` y `replace()` para quitar espacios, mayúsculas y tildes. | La `ñ` también queda como `n`. |
| `ventasPorCiudad(ventas, ciudad)` | Comparo ambas ciudades normalizadas y sumo los valores que coinciden desde 0. | Sin coincidencias o arreglo vacío: 0. `"Medellin"` coincide con `"Medellín"`. |

**Con arreglos vacíos:** los acumuladores quedan en 0, `ventaMayor` devuelve `null` y `ticketPromedio` comprueba el contador antes de dividir. `valorVenta` recibe un objeto, no un arreglo.

### Pruebas con tres entradas

Utilicé el arreglo completo, una sola venta (`ventas[5]`: id 6, Bogotá, 2 unidades a $26.000) y el arreglo vacío.

| Función | 12 ventas | 1 venta | Arreglo vacío |
|---|---:|---:|---|
| `totalVendido` | 985000 | 52000 | 0 |
| `unidadesVendidas` | 21 | 2 | 0 |
| `ventaMayor` | Venta id 10 | Venta id 6 | `null` |
| `ticketPromedio` | 89545.45 | 52000 | 0 |

**Pruebas adicionales:**

- `valorVenta(ventas[0])` → 84000; `valorVenta(ventas[7])` → 0.
- `ventasPorCiudad(ventas, "Medellín")` → 356000; con `[ventas[5]]` y `"Bogotá"` → 52000; con `[]` o `"Barranquilla"` → 0.
- `ventasPorCiudad(ventas, "  BOGOTÁ ")` → 276000 y con `"Medellin"` → 356000: la normalización funciona.
- `ticketPromedio([ventas[7]])` → 0; `ticketPromedio([ventas[7], ventas[8]])` → 90000. Una venta inválida al comienzo no interrumpe el cálculo.

### Trazas manuales

**Traza 1 — `totalVendido(ventas)`**. Inicio con `total = 0`; sumo todas las ventas, incluida la de cantidad cero.

| Vuelta | id | Cantidad | Precio | Valor de venta | Total acumulado |
|---|---:|---:|---:|---:|---:|
| Inicio | — | — | — | — | 0 |
| 1 | 1 | 2 | 42000 | 84000 | 84000 |
| 2 | 2 | 1 | 26000 | 26000 | 110000 |
| 3 | 3 | 1 | 95000 | 95000 | 205000 |
| 4 | 4 | 1 | 42000 | 42000 | 247000 |
| 5 | 5 | 3 | 45000 | 135000 | 382000 |
| 6 | 6 | 2 | 26000 | 52000 | 434000 |
| 7 | 7 | 1 | 120000 | 120000 | 554000 |
| 8 | 8 | 0 | 42000 | 0 | 554000 |
| 9 | 9 | 2 | 45000 | 90000 | 644000 |
| 10 | 10 | 4 | 42000 | 168000 | 812000 |
| 11 | 11 | 1 | 95000 | 95000 | 907000 |
| 12 | 12 | 3 | 26000 | 78000 | 985000 |

**Resultado:** 985000, igual al programa. En la venta 8 el total no cambia.

**Traza 2 — `ventasPorCiudad(ventas, "Medellín")`**. Normalizo la ciudad a `"medellin"` y comienzo en 0.

| Vuelta | id | Ciudad original | ¿Coincide? | Valor sumado | Total ciudad |
|---|---:|---|---|---:|---:|
| Inicio | — | — | — | — | 0 |
| 1 | 1 | Medellín | Sí | 84000 | 84000 |
| 2 | 2 | Bogotá | No | 0 | 84000 |
| 3 | 3 | Cali | No | 0 | 84000 |
| 4 | 4 | Medellín | Sí | 42000 | 126000 |
| 5 | 5 | `medellín ` | Sí | 135000 | 261000 |
| 6 | 6 | Bogotá | No | 0 | 261000 |
| 7 | 7 | Bogotá | No | 0 | 261000 |
| 8 | 8 | Cali | No | 0 | 261000 |
| 9 | 9 | Cali | No | 0 | 261000 |
| 10 | 10 | Pereira | No | 0 | 261000 |
| 11 | 11 | Medellín | Sí | 95000 | 356000 |
| 12 | 12 | Bogotá | No | 0 | 356000 |

**Resultado:** 356000, igual al programa. La venta 5 se incluye gracias a la normalización.

---

## MiniReto 3 — Métodos y agrupaciones

### Funciones con métodos

- **`totalVendidoM`:** uso `reduce()` para acumular `valorVenta(venta)` desde 0, sin filtrar ni agrupar. **Resultado:** 985000.
- **`unidadesVendidasM`:** uso `reduce()` para sumar `cantidad`, incluyendo las ventas de cantidad cero. **Resultado:** 21 unidades.
- **`ventasPorCiudadM`:** uso `filter()` para seleccionar la ciudad normalizada y `reduce()` para sumar sus ventas. **Medellín:** 356000.

En `verificar.js` comparé las versiones originales y las versiones con métodos usando los mismos datos y parámetros. Las tres comparaciones (`totalVendido`, `unidadesVendidas` y `ventasPorCiudad`) dieron **OK** con `===`.

### Resultados por ciudad y producto

**`totalPorCiudad`:** recorro todas las ventas con `reduce()`, normalizo la ciudad y acumulo dinero en un objeto `{}`. Si una clave no existe, la inicio en 0; si existe, sigo sumando.

| Ciudad | Total vendido |
|---|---:|
| medellin | 356000 |
| bogota | 276000 |
| cali | 185000 |
| pereira | 168000 |
| **Total** | **985000** |

Obtengo cuatro ciudades sin duplicados por diferencias de escritura.

**`unidadesPorProducto`:** uso `reduce()` y un objeto para agrupar las cantidades por nombre de producto normalizado. Cada clave empieza en 0 y acumula unidades.

| Producto | Unidades |
|---|---:|
| origen huila 500 g | 7 |
| origen narino 250 g | 6 |
| prensa francesa | 2 |
| origen sierra 500 g | 5 |
| molino manual | 1 |
| **Total** | **21** |

**`topProductosPorValor(ventas, 3)`:** agrupo el dinero por producto con `reduce()`, convierto el objeto en arreglo con `Object.entries()`, ordeno de mayor a menor mediante `sort((a, b) => b[1] - a[1])` y selecciono los primeros `k` con `slice(0, k)`.

| Puesto | Producto | Valor generado |
|---|---|---:|
| 1 | origen huila 500 g | 294000 |
| 2 | origen sierra 500 g | 225000 |
| 3 | prensa francesa | 190000 |

### Orden de las ventas

Copié `ventas` con `[...ventas]` y comparé los ID antes y después del ranking mediante `map()`: se conservó el orden **1, 2, 3, ..., 12**. `sort()` modificó el arreglo creado por `Object.entries()`, no las ventas originales; `slice()` también devuelve otro arreglo.

---

## MiniReto 4 — Errores y soluciones

### Ciudades duplicadas

- **Síntoma:** Bogotá aparecía dos veces en el reporte.
- **Prueba:** creé un objeto con `"Bogotá": 10000` y `"BOGOTÁ": 20000`; JavaScript las guardó como claves diferentes.
- **Causa:** los nombres de propiedades distinguen mayúsculas, minúsculas y espacios.
- **Corrección:** normalicé las ciudades antes de agruparlas. Los valores quedaron en una sola clave:

```js
// Sin normalizar
{ 'Bogotá': 10000, 'BOGOTÁ': 20000 }
// Normalizado
{ bogota: 30000 }
```

### Promedio con `NaN`

- **Síntoma:** el promedio devolvía `NaN` al consultar un día sin ventas, por ejemplo `"2026-09-10"`.
- **Prueba y causa:** creé dos variables con valor 0 y comprobé que `0 / 0` da `NaN`.
- **Corrección:** verifico que el contador de ventas válidas sea distinto de 0 antes de dividir. `ticketPromedio([])` devuelve **0**.

**Resultado:** reproduje ambos errores y comprobé las correcciones.

---

## MiniReto 5 — Medición de algoritmos

### Generador de ventas

Creé `generarVentas(n)` para producir la cantidad de ventas indicada. Utilicé `Math.random()` y `Math.floor()` para seleccionar productos, ciudades, cantidades y clientes; `Date` para generar fechas aleatorias de 2026; un ciclo `for` para crear registros; `push()` para guardarlos y `return` para devolver el arreglo.

### Contadores y funciones

Creé `totalVendidoInstrumentado`, `ventaMayorInstrumentalizada` y `totalVentasPorCiudadInstrumentalizada`. A cada una le pasé un contador con `visitas` y `comparaciones`. Aprendí que puedo modificar las propiedades de ese objeto dentro de la función sin devolver el contador con `return`. Probé las tres funciones con las 12 ventas originales y sus resultados fueron correctos.

También creé `primeraVenta(ventas, contador)`, que obtiene directamente `ventas[0]` y registra una visita, sin recorrer el arreglo.

### Pruebas y resultados

Antes de probar 100, 1.000, 10.000 y 100.000 ventas, predije cuántas operaciones registraría cada función. Después creé un **orquestador** para ejecutar las pruebas y mostré las operaciones con `console.table()`.

| Ventas | Total vendido | Venta mayor | Total por ciudad | Primera venta |
|---|---:|---:|---:|---:|
| 100 | 100 | 200 | 200 | 1 |
| 1.000 | 1.000 | 2.000 | 2.000 | 1 |
| 10.000 | 10.000 | 20.000 | 20.000 | 1 |
| 100.000 | 100.000 | 200.000 | 200.000 | 1 |

Los valores representan **visitas + comparaciones registradas**. Las mediciones coincidieron con mis predicciones.

### Conclusiones

- **`totalVendido` — O(n):** recorro todas las ventas para sumar sus valores.
- **`ventaMayor` — O(n):** reviso todas las ventas para encontrar la mayor.
- **`totalPorCiudad` — O(n):** recorro todas las ventas para acumular por ciudad.
- **`primeraVenta` — O(1):** accedo directamente a `ventas[0]`, así que registro una visita sin importar el tamaño del arreglo.

Comprendí que **O(n)** crece de forma lineal: 10 veces más ventas implican 10 veces más operaciones registradas. Dos operaciones por venta, o usar un acumulador, no significan **O(n²)**; el crecimiento cuadrático aparece, por ejemplo, con recorridos anidados sobre todos los elementos.

Aprendí a generar datos, medir operaciones y distinguir **O(1)** de **O(n)**.

---

## MiniReto 6 — Clientes recurrentes

### Prueba con las 12 ventas

Agregué la función original `clientesRecurrentes(ventas)` a `analitica.js` y la probé desde `verificar.js`. Obtuve **`["C01", "C02", "C03"]`**, como pedía el reto. El primer `for` selecciona una venta (`i`) y el segundo (`j = i + 1`) la compara con las posteriores. Si el cliente se repite y aún no está en `recurrentes`, lo agrego con `push()`.

### Traza con 5 ventas

Usé este arreglo de prueba: **`[C01, C02, C01, C03, C02]`**. Seguí las comparaciones entre `ventas[i].cliente` y `ventas[j].cliente`:

| `i` | `j` | Clientes comparados | ¿Iguales? |
|---:|---:|---|---|
| 0 | 1 | C01 / C02 | No |
| 0 | 2 | C01 / C01 | Sí: guardo C01 |
| 0 | 3 | C01 / C03 | No |
| 0 | 4 | C01 / C02 | No |
| 1 | 2 | C02 / C01 | No |
| 1 | 3 | C02 / C03 | No |
| 1 | 4 | C02 / C02 | Sí: guardo C02 |
| 2 | 3 | C01 / C03 | No |
| 2 | 4 | C01 / C02 | No |
| 3 | 4 | C03 / C02 | No |

**Resultado:** `['C01', 'C02']`. Conté **10 comparaciones**: 4 cuando `i = 0`, luego 3, 2, 1 y 0. `i` solo avanza cuando termina el ciclo de `j`.

### Comparaciones para cualquier cantidad de ventas

Generalicé el patrón con la fórmula **`n × (n - 1) / 2`**, donde `n` es el número de ventas. Comprobé que con **5 ventas hay 10** comparaciones, con **6 hay 15** y con **10 hay 45**. La fórmula cuenta las comparaciones entre dos ventas, **sin incluir el trabajo interno de `includes()`**.

### Medición de tiempos

Usé el generador del MiniReto 5 y rodeé únicamente la ejecución de `clientesRecurrentes()` con `console.time()` y `console.timeEnd()`, usando la misma etiqueta. Las ventas se generaron antes de iniciar el cronómetro.

| Ventas | Comparaciones calculadas | Tiempo medido | Aumento del tiempo |
|---:|---:|---:|---:|
| 1.000 | 499.500 | 1,701 ms | — |
| 2.000 | 1.999.000 | 5,149 ms | ×3,03 |
| 4.000 | 7.998.000 | 15,188 ms | ×2,95 |
| 8.000 | 31.996.000 | 79,484 ms | ×5,23 |
| 16.000 | 127.992.000 | 440,296 ms | ×5,54 |
| 100.000 | 4.999.950.000 | 41,867 s | — |

**Análisis:** al duplicar las ventas, las comparaciones crecen aproximadamente **4 veces**. Los tiempos no aumentaron exactamente por cuatro porque dependen de la ejecución y del costo de otras operaciones. Los ciclos anidados tienen complejidad **O(n²)**: al pasar de 1.000 a 16.000 ventas, los datos crecieron 16 veces, pero las comparaciones casi 256 veces.

### Estimaciones para más ventas

Usé las mediciones reales y un **modelo aproximado O(n²)** para estimar tiempos antes de ejecutar entradas más grandes.

- **100.000 ventas:** partí de 16.000 ventas y **440,296 ms**. Como `100.000 / 16.000 = 6,25`, calculé `440,296 × 6,25² ≈ 17.199 ms`, es decir, **17,2 segundos**. Como la estimación era menor de dos minutos, ejecuté la prueba: el tiempo real fue **41,867 segundos**.
- **1.000.000 de ventas:** partí de los **41,867 segundos reales** de 100.000 ventas. Como el tamaño se multiplica por 10, estimé `41,867 × 10² = 4.186,7 segundos`, aproximadamente **69,8 minutos (1 hora y 10 minutos)**. No ejecuté esta cantidad.

La estimación es orientativa: el tiempo real puede cambiar y el modelo cuadrático no incluye por completo el costo adicional de `includes()`.

### Costo oculto de `includes()` y peor caso

Descubrí que **`recurrentes.includes(cliente)` también recorre un arreglo**: en el peor caso revisa todos los clientes guardados, por lo que su búsqueda es **O(r)**, donde `r` es la cantidad de clientes en `recurrentes`. Gracias al operador `&&`, solo se ejecuta cuando las dos ventas comparadas pertenecen al mismo cliente.

Aunque las comparaciones de los dos `for` son **O(n²)**, si `includes()` debe buscar en un arreglo grande muchas veces, el **peor caso de la función completa puede llegar a O(n³)**. Por eso, contar únicamente las comparaciones entre ventas no refleja todo el trabajo del reporte.

### Conclusión para la gerente

Comprobé que el reporte tarda mucho más cuando aumenta la cantidad de ventas, porque compara cada registro con muchos otros y además revisa si ya guardó a los clientes repetidos. Al pasar de **1.000 a 100.000 ventas**, las comparaciones aumentaron aproximadamente **10.010 veces**, y con 100.000 ventas el reporte tardó casi **42 segundos**.

Como solución, propongo evitar comparar todas las ventas entre sí. Podemos recorrerlas una sola vez y utilizar conjuntos `Set` para recordar los clientes vistos e identificar a los que compraron más de una vez; esto permitiría un crecimiento **O(n) en promedio** y haría el reporte más rápido.

---

## MiniReto 7 — Memoria de los reportes

### Objetivo y funciones

En este reto comparé **dos maneras de calcular el total vendido en una ciudad**. Quería comprobar si ambas entregaban el mismo resultado y cuál necesitaba menos memoria adicional.

- **`totalCiudadCadena(ventas, ciudad)`:** utilicé `map → filter → map → reduce` para normalizar ciudades, seleccionar las ventas que coinciden, calcular el valor de cada venta y sumar el dinero.
- **`totalCiudadUnaPasada(ventas, ciudad)`:** utilicé un solo `for...of`, comparé las ciudades normalizadas y sumé las ventas que coincidían en un acumulador. No creé arreglos intermedios.

**Prueba realizada:** generé **10.000 ventas** con `generarVentas(10000)` y pasé el **mismo arreglo** y la ciudad **Medellín** a ambas funciones. Las dos devolvieron **493.948.000**. Por eso comprobé que obtienen el mismo resultado sin modificar las ventas originales.

### Recorridos y arreglos nuevos

Para entender la tabla, utilicé estas letras:

- **`n`:** cantidad **total de ventas** recibidas por la función; en nuestra prueba, `n = 10.000`.
- **`m`:** cantidad de ventas que **coinciden con la ciudad buscada** después de aplicar `filter()`. **No significa `map`**. Siempre se cumple `m ≤ n`.

En `totalCiudadCadena()` ocurre lo siguiente, en este orden:

| Paso | Método | ¿Qué reviso? | ¿Qué obtengo? | ¿Crea arreglo nuevo? |
|---|---|---|---|---|
| 1 | Primer `map()` | Las **n** ventas | **n** objetos con la ciudad normalizada | Sí, de n elementos |
| 2 | `filter()` | Las **n** ventas normalizadas | Las **m** ventas de la ciudad buscada | Sí, de m elementos |
| 3 | Segundo `map()` | Solo las **m** ventas filtradas | **m** números (`cantidad × precio`) | Sí, de m elementos |
| 4 | `reduce()` | Los **m** números anteriores | **Un único total** acumulado | No |

**Conclusión de los recorridos:** llamo cuatro métodos, pero **solo los primeros dos revisan las n ventas completas**. Los otros dos recorren únicamente las m ventas filtradas. Por lo tanto, cuento `n + n + m + m = 2n + 2m` visitas a elementos. También se crean **3 arreglos nuevos**.

**Ejemplo para entender las letras (no es otra medición):** si recibo 10.000 ventas (`n`) y solo 2.000 son de Medellín (`m`), los recorridos revisan 10.000, 10.000, 2.000 y 2.000 elementos, respectivamente. En total son **24.000 visitas a elementos**. La comparación de ciudad se realiza en `filter()`; el segundo `map()` **ya no compara ciudades**, sino que calcula el dinero de las ventas seleccionadas.

En `totalCiudadUnaPasada()` hago **un recorrido de n ventas con `for...of`**, verifico la ciudad dentro del mismo ciclo y actualizo un acumulador numérico. **No creo arreglos nuevos**.

### Complejidad temporal y espacial

| Función | Tiempo | Memoria adicional | Explicación |
|---|---|---|---|
| `totalCiudadCadena()` | **O(n)** | **O(n)** | Hace varios recorridos y crea tres arreglos intermedios. |
| `totalCiudadUnaPasada()` | **O(n)** | **O(1)** | Recorre las ventas una vez y solo utiliza variables y un acumulador. |

**¿Por qué las dos son O(n) en tiempo?** En el peor caso, todas las ventas coinciden con la ciudad, así que `m = n`. La cadena recorre `2n + 2m = 4n` elementos. En Big O eliminamos la constante 4 y queda **O(4n) = O(n)**. La versión de una pasada también es O(n), porque visita cada venta una vez. **Hacer cuatro recorridos seguidos no equivale a tener cuatro ciclos anidados.**

**¿Por qué cambia la memoria?** La cadena crea un arreglo de n elementos y otros dos de hasta m elementos; el primer `map()` también crea objetos normalizados. Esa memoria puede crecer con las ventas: **O(n)**. En cambio, la versión de una pasada conserva únicamente unas cuantas variables y un número acumulado: **O(1)** de memoria adicional. Esta comparación no incluye el arreglo de ventas recibido, porque ya existía antes de llamar a las funciones.

### Memoria de las funciones del motor

Clasifiqué la **memoria adicional** de las funciones, no cuánto tardan. Aquí `n` representa las ventas; `c`, las **ciudades distintas**; y `p`, los **productos distintos**.

**Funciones con espacio O(1)** (memoria adicional constante):

| Función | ¿Por qué? |
|---|---|
| `valorVenta()` | Multiplico cantidad por precio y devuelvo un número. |
| `totalVendido()`, `unidadesVendidas()`, `totalVendidoM()`, `unidadesVendidasM()` | Sumo valores con un acumulador numérico. |
| `ventaMayor()` | Guardo el valor mayor y una referencia a su venta. |
| `ticketPromedio()` | Utilizo un total y un contador. |
| `ventasPorCiudad()`, `totalCiudadUnaPasada()` | Comparo ciudades y acumulo dinero, sin crear arreglos. |
| `primeraVenta()` | Consulto directamente `ventas[0]`. |
| `totalPorCiudad()` (ciudades fijas) | **O(1)**: si solo se permiten cuatro ciudades, el objeto acumulador tendrá como máximo cuatro propiedades, aunque aumenten las ventas. |

**Funciones cuyo espacio puede crecer:**

| Función | Espacio | ¿Por qué? |
|---|---|---|
| `ventasPorCiudadM()`, `ventasDelDia()` | **O(n)** | `filter()` crea otro arreglo que, en el peor caso, contiene todas las ventas. |
| `totalCiudadCadena()` | **O(n)** | Los dos `map()` y `filter()` crean tres arreglos. |
| `clientesRecurrentes()` | **O(n)** | El arreglo `recurrentes` puede guardar muchos clientes distintos. |
| `totalPorCiudad()` (ciudades no fijas) | **O(c)**, hasta **O(n)** | Si se permiten nuevas ciudades, el objeto añade una propiedad por cada ciudad diferente (`c`). En el peor caso, podría haber una ciudad distinta por venta (`c = n`). |
| `unidadesPorProducto()` | **O(p)**, hasta **O(n)** | El objeto agrega una propiedad por producto distinto. |
| `topProductosPorValor()` | **O(p)**, hasta **O(n)** | Agrupo productos en un objeto; `Object.entries()` y `slice()` también crean arreglos. |

**Aclaración:** incluí `totalPorCiudad()` en ambas tablas porque son **dos escenarios** diferentes.
 Escenario 1: con ciudades fijas su memoria adicional es **O(1)**.
 Escenario 2: si se permiten ciudades nuevas es **O(c)** y puede llegar a **O(n)** en el peor caso.

### Decisión final

Decidí conservar **`totalCiudadUnaPasada()`** para el motor porque las dos versiones tardan O(n), pero esta utiliza **O(1) de memoria adicional**. Con un solo `for...of` reviso las ventas, compruebo la ciudad, sumo las que coinciden y devuelvo el acumulador.

 La versión encadenada también es buena opcion, un poco **"mas facil"**, pero crea tres arreglos encadenados (uno depende del otro), y eso consume mucha mas memoria; por eso prefiero `totalCiudadUnaPasada` porque el servidor tiene recursos limitados y esta no me crea ni un solo arreglo.
  Conservé ambas funciones para documentar y comprobar la comparación.


### Revision de compañero (santiago arboleda)

**Buen informe**, con informacion clara y opurtuna, me queda claro que es el proyecto, como se ejecuta y como se esta mejorando el rendimiento de complejidad temporal y espacial.

Recomendacion : puedes probar escribiendo el codigo en ingles, para mejorar y acostumbrarse al lenguaje 

### MiniReto 9 — Optimización de clientes recurrentes

**1. Entender el problema**

- **Entrada:** Un arreglo de ventas donde cada registro tiene un identificador de cliente.
- **Salida:** Un arreglo con los clientes que realizaron dos o más compras, sin repetir identificadores.
- **Restricciones:** No modificar las ventas originales y obtener los mismos resultados que la función anterior.
- **Objetivo:** Optimizar el reporte de clientes recurrentes para procesar 100.000 ventas en menos de un segundo.

**2. Ejemplos y casos borde**

Probé diferentes situaciones para definir el comportamiento de las funciones:

- Arreglo vacío → `[]`.
- Clientes que compraron una sola vez → `[]`.
- Un cliente que compró tres veces → su identificador aparece una sola vez.
- Clientes recurrentes mezclados con clientes que compraron una vez → solamente devuelvo los recurrentes.

Con los datos originales de Café Origen, el resultado esperado es `["C01", "C02", "C03"]`.

**3. Fuerza bruta**

En el MiniReto 6 había implementado `clientesRecurrentes()` utilizando dos ciclos `for` anidados. El primero selecciona una venta y el segundo la compara con las siguientes.

Esta solución funciona, pero realiza demasiadas comparaciones cuando aumentan los registros. Sus comparaciones tienen complejidad O(n²), y `includes()` también puede agregar trabajo al buscar clientes en el arreglo de recurrentes.

**4. Optimizar**

Decidí utilizar `Set` y `Map` para evitar las comparaciones repetidas.

- Con `Set` puedo guardar los clientes que ya encontré y comprobar rápidamente si vuelven a aparecer.
- Con `Map` puedo guardar el identificador de cada cliente junto con su cantidad de compras.

La idea fue utilizar estructuras que permitan consultas rápidas, en lugar de comparar cada venta con las demás.

**5. Implementar**

Implementé dos alternativas:

- **`clientesRecurrentesSet()`:** recorro las ventas una vez y utilizo dos Sets. Uno guarda los clientes vistos y el otro los recurrentes. Al final convierto el Set de recurrentes en un arreglo usando el operador de propagación `...`.
- **`comprasPorCliente()`:** utilizo un Map para contar las compras de cada cliente mediante `has()`, `get()` y `set()`.
- **`clientesRecurrentesMap()`:** recorro el Map utilizando desestructuración para obtener el cliente y su cantidad de compras. Si tiene dos o más, lo agrego al arreglo de recurrentes.

Las nuevas versiones tienen complejidad temporal esperada O(n), porque las operaciones de búsqueda de Set y Map suelen ser O(1) en promedio.

**6. Probar**

Primero comparé las tres versiones utilizando las 12 ventas originales. Todas devolvieron:

`["C01", "C02", "C03"]`

Después generé 5.000 ventas y comparé los resultados ordenados utilizando `sort()` y `JSON.stringify()`.

Las dos comparaciones devolvieron `true`, confirmando que las versiones con Set y Map encontraron los mismos clientes que la original.

### Mediciones de rendimiento

Utilicé `console.time()` y `console.timeEnd()` para medir las funciones con el mismo conjunto de ventas en cada prueba.

| Función | 1.000 ventas | 10.000 ventas | 100.000 ventas |
|---|---:|---:|---:|
| Original | 5,896 ms | 124,167 ms | No ejecutada |
| Set | 0,654 ms | 0,900 ms | 19,560 ms |
| Map | 0,152 ms | 1,604 ms | 9,118 ms |

No ejecuté la versión original con 100.000 ventas en esta prueba porque ya había comprobado anteriormente que podía tardar demasiado.

Los tiempos pueden variar entre ejecuciones, pero estas mediciones muestran que las dos versiones optimizadas fueron mucho más rápidas con los datos utilizados.

### Tiempo y memoria

La versión original realiza comparaciones O(n²) y utiliza hasta O(n) de memoria adicional para guardar los recurrentes.

Las versiones con Set y Map tienen tiempo esperado O(n) y espacio O(n) en el peor caso, porque guardan información de los clientes. Si aumenta la cantidad de clientes diferentes, también puede aumentar la memoria utilizada.

Aunque necesitan almacenar información adicional, evitan volver a comparar todas las ventas. Por eso utilizo memoria para reducir considerablemente el tiempo de ejecución.

### Conclusión

Conseguí que las versiones con Set y Map procesaran 100.000 ventas en menos de un segundo, cumpliendo el requisito del marketplace en las pruebas realizadas.

También comprobé que las tres versiones devuelven los mismos clientes recurrentes.

La principal mejora fue reemplazar las comparaciones repetidas por búsquedas rápidas utilizando Set y Map.

**Dónde comprobarlo:** Las funciones están en `src/analitica.js` y las pruebas en `src/pruebaRecurrentes.js`. Desde la raíz del repositorio puedo ejecutar `node src/pruebaRecurrentes.js`.


### MiniReto 10 — Producto estrella por ciudad

Implementé `productoEstrellaPorCiudad(ventas)` utilizando un Map principal para las ciudades y un Map interno para contar las apariciones de cada producto.

**Traza y resultados con las 12 ventas:**

| Ciudad | Producto estrella | Apariciones |
|---|---|---:|
| Medellín | Origen Huila 500 g | 2 |
| Bogotá | Origen Nariño 250 g | 3 |
| Cali | Prensa francesa | 1 |
| Pereira | Origen Huila 500 g | 1 |

Primero conté las apariciones de cada producto. Después recorrí los Map internos para seleccionar el producto con la frecuencia más alta.

En Cali hubo un empate entre tres productos. Conservé Prensa francesa porque fue el primero registrado y utilicé la condición `cantidad > maxCantidad`.

**Complejidad:** O(n) de tiempo esperado y O(n) de espacio adicional.

### MiniReto 10 — Primer cliente único

Implementé `primerClienteUnico(ventas)` usando un Map para contar cuántas veces aparece cada cliente.

**Traza de búsqueda:**

| Cliente | Apariciones | Decisión |
|---|---:|---|
| C01 | 3 | Continuar |
| C02 | 2 | Continuar |
| C03 | 2 | Continuar |
| C04 | 1 | Devolver C04 |

Recorrí el Map en orden de inserción para encontrar el primer cliente con una sola aparición.

**Pruebas realizadas:**

- Ventas originales: `C04`.
- Arreglo vacío: `null`.

**Complejidad:** O(n) de tiempo esperado y O(n) de espacio adicional.

### Conclusión del MiniReto 10

Aprendí a utilizar Map para buscar complementos, contar frecuencias y organizar datos por ciudad. También practiqué Map anidados, desestructuración y reglas de desempate.

Comprobé que estas soluciones permiten trabajar con recorridos lineales, utilizando memoria adicional para facilitar las búsquedas.


## MiniReto 11 — La mejor racha y el presupuesto exacto

### 1. Objetivo

En este reto implementé dos técnicas: **ventana deslizante** y **dos punteros**.

El objetivo fue encontrar los 7 días consecutivos con mayores ventas y seleccionar dos productos cuya suma se acerque lo máximo posible a un presupuesto sin superarlo.

### 2. Mejor semana por fuerza bruta

Implementé `mejorSemanaBruta(dias, k)` utilizando dos ciclos `for`.

El primer ciclo recorre las posibles posiciones de inicio de una semana y el segundo suma los `k` días consecutivos desde esa posición.

Utilicé `-Infinity` para inicializar el máximo y guardé el índice de inicio cada vez que encontré una suma mayor.

**Resultado con septiembre:**

| Dato | Resultado |
|---|---|
| Total máximo | 3670 (miles de pesos) |
| Total en COP | $3.670.000 |
| Día de inicio | 24 |
| Día final | 30 |

**Complejidad:** O(n × k) en tiempo y O(1) en espacio adicional.

### 3. Mejor semana con ventana deslizante

Implementé `mejorSemana(dias, k)` para evitar sumar nuevamente todos los días de cada semana.

Primero sumé los `k` días iniciales. Después recorrí el resto del arreglo, restando el día que salía de la ventana y sumando el nuevo día que entraba.

Utilicé `dias[j - k]` para identificar el día que salía y `dias[j]` para obtener el que entraba.

También guardé el mayor total y el índice inicial de la mejor semana.

#### Traza de las tres primeras ventanas

**Ventana 1 — Días 1 al 7**

`[320, 410, 280, 390, 510, 620, 700]`

Sumé los siete valores desde cero.

**Total: 3230**

**Ventana 2 — Días 2 al 8**

`320 [410, 280, 390, 510, 620, 700, 300]`

Salió 320 y entró 300.

**Cálculo:** 3230 − 320 + 300 = **3210**

**Ventana 3 — Días 3 al 9**

`320, 410 [280, 390, 510, 620, 700, 300, 290]`

Salió 410 y entró 290.

**Cálculo:** 3210 − 410 + 290 = **3090**

| Ventana | Días | Sale | Entra | Total |
|---|---|---:|---:|---:|
| 1 | 1–7 | — | — | 3230 |
| 2 | 2–8 | 320 | 300 | 3210 |
| 3 | 3–9 | 410 | 290 | 3090 |

La ventana deslizante obtuvo el mismo resultado que fuerza bruta: **$3.670.000, comenzando el día 24**.

**Complejidad:** O(n) en tiempo y O(1) en espacio adicional.

### 4. Pruebas y comparación de rendimiento

Realicé las pruebas en `verificar.js` para mantener separadas las funciones de su validación.

Primero comparé los resultados con los 30 días de septiembre utilizando `JSON.stringify()` y `===`. La comparación devolvió `true`.

Después generé un arreglo de **100.000 días aleatorios**, con valores entre 100 y 1000, utilizando `Math.random()`, `Math.floor()` y `push()`.

Ejecuté ambas funciones con el mismo arreglo y medí sus tiempos utilizando `console.time()` y `console.timeEnd()`.

**Resultados obtenidos:**

| Función | Prueba 1 | Prueba 2 |
|---|---:|---:|
| Fuerza bruta | 2.134 ms | 2.152 ms |
| Ventana deslizante | 0.993 ms | 0.722 ms |
| ¿Resultados iguales? | true | true |

En ambas pruebas la ventana deslizante fue más rápida. Comprobé que evita realizar nuevamente las sumas de los días que permanecen dentro de la ventana.

### 5. Dos punteros — `parMasCercano()`

Implementé `parMasCercano(precios, presupuesto)` para encontrar dos productos cuya suma fuera la mayor posible sin superar el presupuesto.

Primero creé una copia del catálogo y lo ordené de menor a mayor utilizando `.sort()` y la propiedad `precio`.

Después utilicé dos punteros: `izquierda` desde el primer producto y `derecha` desde el último.

Si la suma superaba el presupuesto, disminuía `derecha` para buscar un producto más barato. Si la suma era válida, la comparaba con la mejor encontrada y aumentaba `izquierda` para intentar mejorarla.

Guardé la mejor pareja y su suma. Si no encontraba una combinación válida, devolvía `null`.

#### Traza de los punteros — Presupuesto $100.000

| Vuelta | Izquierda | Derecha | Suma | Decisión |
|---|---:|---:|---:|---|
| 1 | 0 | 7 | $138.000 | Supera → derecha-- |
| 2 | 0 | 6 | $113.000 | Supera → derecha-- |
| 3 | 0 | 5 | $97.000 | Guardo pareja → izquierda++ |
| 4 | 1 | 5 | $105.000 | Supera → derecha-- |
| 5 | 1 | 4 | $71.000 | No mejora → izquierda++ |
| 6 | 2 | 4 | $80.000 | No mejora → izquierda++ |
| 7 | 3 | 4 | $87.000 | No mejora → izquierda++ |

Cuando ambos punteros llegaron al índice 4, el ciclo terminó porque ya no quedaban dos posiciones diferentes por comparar.

**Mejor combinación encontrada:**

Filtros de papel x100 ($18.000) + Origen Huila 1 kg ($79.000) = **$97.000**.

La combinación quedó a $3.000 del presupuesto, sin superarlo.

### 6. Pruebas de presupuesto

| Presupuesto | Resultado | Total |
|---|---|---:|
| $100.000 | Filtros + Origen Huila 1 kg | $97.000 |
| $140.000 | Origen Sierra 500 g + Prensa francesa | $140.000 |
| $40.000 | Sin combinación válida | null |

Las tres pruebas devolvieron los resultados esperados.

Comprobé que la función no supera el presupuesto y devuelve `null` cuando no alcanza para comprar dos productos diferentes.

### 7. Complejidad temporal y espacial

| Función | Tiempo | Espacio |
|---|---|---|
| `mejorSemanaBruta()` | O(n × k) | O(1) |
| `mejorSemana()` | O(n) | O(1) |
| `parMasCercano()` | O(n log n) | O(n) |

En fuerza bruta vuelvo a sumar cada bloque de `k` días. Si `k` es fijo, como los 7 días del ejercicio, su tiempo también es O(n), pero realiza más operaciones.

En ventana deslizante calculo la primera suma y después actualizo cada ventana en tiempo constante, manteniendo un recorrido total O(n).

En `parMasCercano()`, el ordenamiento cuesta O(n log n) y el recorrido de dos punteros cuesta O(n). La complejidad total queda en O(n log n). La copia del catálogo requiere O(n) de memoria adicional.

### 8. Conclusión

En este reto aprendí a utilizar la ventana deslizante para reutilizar resultados anteriores y no hacer cálculos repetidos.

También aprendí a trabajar con dos punteros sobre arreglos ordenados, moviéndolos según el presupuesto para encontrar una combinación válida y cercana al límite.

Comprobé los resultados con pruebas reales, comparé tiempos de ejecución, todas las pruebas estan en verificar.js


## MiniReto 12 — Analítica Café Origen v1.0

### 1. Reporte final

En este MiniReto actualicé `reporte.js` utilizando las funciones que ya había desarrollado en los retos anteriores.

Conservé los cálculos del reporte original y agregué clientes recurrentes con `Set`, producto estrella por ciudad, combo de regalo, cliente para cupón y mejor semana.

Para el combo utilicé `parMasCercano()` con un presupuesto de $87.000 y para la mejor semana utilicé `mejorSemana()` con los datos de `ventasDiarias`.

No necesité volver a programar los algoritmos, solamente importarlos y llamarlos desde el reporte.

### 2. Ventas generadas desde la terminal

Utilicé `process.argv[2]` para recibir la cantidad de ventas que ingreso por la terminal.

Como ese argumento llega en formato `string`, utilicé `Number()` para convertirlo en número y pasarlo a `generarVentas()`.

Si no ingreso ningún argumento, el programa trabaja con las 12 ventas originales. Si ingreso una cantidad, reemplazo el arreglo `ventas` por las ventas generadas.

También organicé los identificadores de los clientes recurrentes de menor a mayor utilizando `sort()`.

### 3. Organización del proyecto

Separé las pruebas de errores del reporte principal y las pasé a `verificar.js`.

Dejé `reporte.js` encargado de mostrar los análisis, mientras que `analitica.js` conserva las funciones del motor.

Actualicé `RENDIMIENTO.md` con las complejidades y mediciones de las versiones, y `README.md` con la descripción, estructura, comandos y preguntas que responde el proyecto.

### 4. Resumen de los 12 MiniRetos

| MiniReto | Qué desarrollé | Qué utilicé |
|---|---|---|
| 1 | Revisé las 12 ventas y sus propiedades. | Arreglos, objetos y casos borde. |
| 2 | Calculé totales, unidades y promedios. | Ciclos y acumuladores. |
| 3 | Agrupé ventas y creé rankings. | `map`, `filter`, `reduce`, `sort` y `slice`. |
| 4 | Construí el primer reporte. | Funciones y resultados por consola. |
| 5 | Generé ventas y conté operaciones. | Ciclos, contadores y mediciones. |
| 6 | Busqué clientes recurrentes. | Fuerza bruta y ciclos anidados. |
| 7 | Comparé dos formas de recorrer los datos. | Métodos encadenados y un solo recorrido. |
| 8 | Analicé el rendimiento del motor. | Complejidad temporal y espacial. |
| 9 | Optimicé los clientes recurrentes. | `Set` y `Map`. |
| 10 | Busqué combos, productos estrella y clientes únicos. | `Map` y conteos. |
| 11 | Calculé la mejor semana y parejas por presupuesto. | Ventana deslizante y dos punteros. |
| 12 | Integré el reporte final. | Funciones optimizadas y `process.argv`. |

### 5. Lo que aprendí

En este reto aprendí a recibir argumentos desde la terminal utilizando `process.argv` y a trabajar con diferentes cantidades de ventas sin modificar todas las llamadas del reporte.

También entendí la importancia de reutilizar las funciones que ya construí, mantener las pruebas separadas y comparar el rendimiento antes de elegir un algoritmo.

Durante estos 12 MiniRetos pasé de trabajar con un arreglo pequeño a construir un motor que puede analizar cantidades grandes de ventas utilizando diferentes estrategias de programación.