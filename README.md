# Café Origen Analítica

## Descripción

Café Origen Analítica es un proyecto que desarrollé con JavaScript y Node.js para analizar las ventas de una cafetería.

Comencé con 12 ventas guardadas en un arreglo de objetos. Después fui agregando funciones para calcular el dinero vendido, las unidades, las ventas por ciudad y los productos que más dinero generan.

También implementé funciones para identificar clientes recurrentes, encontrar el producto estrella de cada ciudad, sugerir un combo de regalo, elegir un cliente para un cupón y calcular la mejor semana de ventas.

En la versión 1.0 puedo ejecutar un reporte desde la terminal con las 12 ventas originales o generar más ventas para comprobar el rendimiento del motor.

## Tecnologías utilizadas

- JavaScript
- Node.js
- Git y GitHub
- Visual Studio Code

## Estructura del proyecto

```text
cafe-origen-analitica/
├── src/
│   ├── datos.js
│   ├── catalogo.js
│   ├── generador.js
│   ├── analitica.js
│   ├── reporte.js
│   ├── verificar.js
│   ├── explorar.js
│   ├── instrumentadas.js
│   ├── medir.js
│   └── pruebaRecurrentes.js
├── README.md
├── RENDIMIENTO.md
└── bitacora.md
```

### Descripción de los archivos

- `datos.js`: guarda las 12 ventas originales y los 30 totales diarios de septiembre.
- `catalogo.js`: contiene los productos del catálogo con sus precios.
- `generador.js`: crea ventas aleatorias según la cantidad que le pase.
- `analitica.js`: contiene las funciones del motor, tanto las originales como las optimizadas.
- `reporte.js`: llama las funciones y muestra los resultados en la terminal.
- `verificar.js`: contiene las pruebas para comprobar los resultados y los casos borde.
- `explorar.js`: lo utilicé para explorar los datos y practicar las funciones.
- `instrumentadas.js`, `medir.js` y `pruebaRecurrentes.js`: contienen las mediciones y pruebas de rendimiento.
- `RENDIMIENTO.md`: documenta las complejidades y los tiempos medidos.
- `bitacora.md`: documenta lo que desarrollé en los MiniRetos.

## Cómo ejecutar el proyecto

Primero necesito tener Node.js instalado y abrir la terminal en la carpeta principal del proyecto.

Para ejecutar el reporte con las 12 ventas originales:

```bash
node src/reporte.js
```

Para generar y analizar 10.000 ventas:

```bash
node src/reporte.js 10000
```

Para generar y analizar 100.000 ventas:

```bash
node src/reporte.js 100000
```

Utilicé `process.argv` para recibir la cantidad de ventas desde la terminal. Si no ingreso una cantidad, el reporte utiliza las ventas originales.

Para ejecutar las pruebas:

```bash
node src/verificar.js
```

## ¿Qué preguntas responde?

- ¿Cuánto dinero se vendió en total?
- ¿Cuántas unidades se vendieron?
- ¿Cuánto se vendió por ciudad?
- ¿Cuántas unidades se vendieron de cada producto?
- ¿Cuáles son los tres productos que más dinero generaron?
- ¿Cuáles fueron las ventas de una fecha específica?
- ¿Qué clientes compraron más de una vez?
- ¿Cuál es el producto estrella de cada ciudad?
- ¿Qué dos productos puedo ofrecer como combo de regalo con un presupuesto de $87.000?
- ¿Cuál es el primer cliente que compró una sola vez para ofrecerle un cupón?
- ¿Cuál fue la mejor semana de siete días consecutivos?

## Resultados con las 12 ventas originales

cuando ejecute `node src/reporte.js` con las ventas originales obtuve estos resultados:

- **Total vendido:** $985.000.
- **Unidades vendidas:** 21.
- **Clientes recurrentes:** C01, C02 y C03.
- **Primer cliente único:** C04.

### Ventas por ciudad

| Ciudad | Total vendido |
|---|---:|
| Medellín | $356.000 |
| Bogotá | $276.000 |
| Cali | $185.000 |
| Pereira | $168.000 |

### Top 3 de productos por valor

| Producto | Valor generado |
|---|---:|
| Origen Huila 500 g | $294.000 |
| Origen Sierra 500 g | $225.000 |
| Prensa francesa | $190.000 |

### Otros resultados

- **Combo de regalo por $87.000:** Origen Huila 500 g ($42.000) y Origen Sierra 500 g ($45.000).
- **Mejor semana:** del 24 al 30 de septiembre, con $3.670.000.

Para la mejor semana utilicé `ventasDiarias`, un arreglo de 30 totales diarios de septiembre que trabajé en el MiniReto 11. Sus valores están expresados en miles de pesos y son independientes de las 12 ventas originales. En el reporte actual, esta sección sigue utilizando esos 30 datos aunque genere más ventas.

Las mediciones y las optimizaciones del motor están documentadas en `RENDIMIENTO.md`.

## Versión

v1.0 — Café Origen Analítica.
