const {ventas} = require("./datos")
const funcionesAnalitica = require("./analitica")
const generador = require("./generador")


const original = funcionesAnalitica.clientesRecurrentes(ventas)
const conSet = funcionesAnalitica.clientesRecurrentesSet(ventas)
const conMap = funcionesAnalitica.clientesRecurrentesMap(ventas)

const comparacion1 = 
JSON.stringify([...original].sort()) === JSON.stringify([...conSet].sort())

const comparadoF = JSON.stringify([...original].sort()) === JSON.stringify([...conMap].sort())
//console.log(comparadoF);
//console.log(comparacion1);


//medicion de rendimiento
const ventasgeneradas = generador.generarVentas(1000)

console.time("original 1000 ventas")
const originalMil = funcionesAnalitica.clientesRecurrentes(ventasgeneradas)
console.timeEnd("original 1000 ventas")

console.time("Set 1000 ventas")
const conSetMil = funcionesAnalitica.clientesRecurrentesSet(ventasgeneradas)
console.timeEnd("Set 1000 ventas")

console.time("Map 1000 ventas")
const conMapMil = funcionesAnalitica.clientesRecurrentesMap(ventasgeneradas)
console.timeEnd("Map 1000 ventas")

console.log("-----------------------------------------------------------------------------------------")
const ventasgeneradas2 = generador.generarVentas(10000)

console.time("original 10000 ventas")
const originalDiezMil = funcionesAnalitica.clientesRecurrentes(ventasgeneradas2)
console.timeEnd("original 10000 ventas")

console.time("Set 10000 ventas")
const conSetDiezMil = funcionesAnalitica.clientesRecurrentesSet(ventasgeneradas2)
console.timeEnd("Set 10000 ventas")

console.time("Map 10000 ventas")
const conMapDiezMil = funcionesAnalitica.clientesRecurrentesMap(ventasgeneradas2)
console.timeEnd("Map 10000 ventas")

console.log("-----------------------------------------------------------------------------------------")
const ventasgeneradas3 = generador.generarVentas(100000)

/*console.time("original 100000 ventas")
const originalCienMil = funcionesAnalitica.clientesRecurrentes(ventasgeneradas3)
console.timeEnd("original 100000 ventas")*/

console.time("Set 100000 ventas")
const conSetCienMil = funcionesAnalitica.clientesRecurrentesSet(ventasgeneradas3)
console.timeEnd("Set 100000 ventas")

console.time("Map 100000 ventas")
const conMapCienMil = funcionesAnalitica.clientesRecurrentesMap(ventasgeneradas3)
console.timeEnd("Map 100000 ventas")


/*const comparacionUno = 
JSON.stringify([...originalMil].sort()) === JSON.stringify([...conSetMil].sort())

const comparacionDos = JSON.stringify([...originalMil].sort()) === JSON.stringify([...conMapMil].sort())
console.log(comparacionUno, comparacionDos);*/



