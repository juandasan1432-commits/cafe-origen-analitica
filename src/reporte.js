let { ventas, ventasDiarias } = require("./datos");
const functionesAnalitica = require("./analitica");
const { catalogo } = require("./catalogo");
const { generarVentas } = require("./generador");

console.time("Reporte v1.0")
const cantidad = process.argv[2]

if(cantidad !== undefined) {
    ventas = generarVentas(Number(cantidad))
}

// ------------------------------------------ RESUMEN GENERAL --------------------------------------------
console.log(" RESUMEN GENERAL ")
console.log(" Total vendido: $",functionesAnalitica.totalVendidoM(ventas).toLocaleString("es-CO"))
console.log(" Total unidades vendidas:",functionesAnalitica.unidadesVendidasM(ventas));
console.log(" ");

//-------- ventasPorCiudad -------------
console.log(" VENTAS POR CIUDAD")
console.table(functionesAnalitica.valoresCiudadFormateado(ventas))
console.log(" ")
 
// -------- unidadesPorProducto ---------
console.log(" UNIDADES POR PRODUCTO");
console.table(functionesAnalitica.unidadesPorProducto(ventas))
console.log(" ")

// ------- topProductosPorValor ---------
console.log(" TOP 3 PRODUCTOS POR VALOR ");
console.table(functionesAnalitica.valoresProductosFormateados(ventas, 3))
console.log("");


//------------------------------------ ventasDelDia -------------------------------------------------
console.log(" VENTAS DEL DIA ");
const ventaDia = functionesAnalitica.ventasDelDia(ventas,"2026-09-03")
console.log(ventaDia);
console.log(" Total vendido en esta fecha fue:", functionesAnalitica.totalVendidoM(ventaDia));
console.log(" Total de unidades vendidas en esta fecha fue:", functionesAnalitica.unidadesVendidasM(ventaDia));
console.log(" ");

console.log(" DIA SIN VENTAS ");
const diaSinVenta = functionesAnalitica.ventasDelDia(ventas,"2026-09-10")
console.log(diaSinVenta);
console.log(" Total vendido en esta fecha fue:", functionesAnalitica.totalVendidoM(diaSinVenta));
console.log(" Total de unidades vendidas en esta fecha fue:", functionesAnalitica.unidadesVendidasM(diaSinVenta));
console.log(" ");


// --------------- CLIENTES RECURRENTES --------------
console.log(" CLIENTES RECURRENTES ");
console.log(functionesAnalitica.clientesRecurrentesSet(ventas).sort((a,b) => Number(a.slice(1) - Number(b.slice(1))))) ;
console.log(" ");


// --------------- PRODUCTO ESTRELLA POR CIUDAD ------------
console.log(" PRODUCTO ESTRELLA POR CIUDAD ");
console.table(functionesAnalitica.productoEstrellaPorCiudad(ventas));
console.log(" ");


// ----------------- COMBO REGALO SUGERIDO -----------------
console.log(" COMBO REGALO SUGERIDO ");
console.log(functionesAnalitica.parMasCercano(catalogo, 87000));
console.log(" ");


// ---------------- CLIENTE PARA CUPON -----------------
console.log(" CLIENTE PARA CUPON ");
console.log(functionesAnalitica.primerClienteUnico(ventas));
console.log(" ");


// ------------------- MEJOR SEMANA ------------------
console.log(" MEJOR SEMANA ");
console.log(functionesAnalitica.mejorSemana(ventasDiarias, 7));
console.log(" ");

console.timeEnd("Reporte v1.0")

