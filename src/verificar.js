const {ventas, ventasDiarias} = require("./datos")
const funcionesAnalitica = require("./analitica")
const generador = require("./generador")
const {catalogo} = require("./catalogo")


if(funcionesAnalitica.totalVendido(ventas) === funcionesAnalitica.totalVendidoM(ventas)){
    console.log("OK") }
    else {
        console.log("diferente")
    }

if(funcionesAnalitica.unidadesVendidas(ventas) === funcionesAnalitica.unidadesVendidasM(ventas)){
    console.log("OK") }
    else {
        console.log("diferente")
    }

if(funcionesAnalitica.ventasPorCiudad(ventas, "medellIN") === funcionesAnalitica.ventasPorCiudadM(ventas, "medellIN")){
    console.log("OK") }
    else {
        console.log("diferente")
    }


//console.log(funcionesAnalitica.ventaMayor(ventas))
//console.log(funcionesAnalitica.clientesRecurrentes(ventas))

//console.log("medellin:", funcionesAnalitica.totalCiudadCadena(ventas, "medellin"))
const generaVentas = generador.generarVentas(10000)
console.log ("El total para medellin es:", funcionesAnalitica.totalCiudadCadena(generaVentas, "medellin"))
console.log("El total para medellin es:", funcionesAnalitica.totalCiudadUnaPasada(generaVentas, "medellin"));


// -------------- PRUEBAS ENTRE MEJORSEMANA Y MEJORSEMANABRUTA ---------------
console.log("");
console.log("------------ PRUEBAS ENTRE MEJORSEMANA Y MEJORSEMANABRUTA ------------");
console.log("")

//const semanaBruta = funcionesAnalitica.mejorSemanaBruta(ventasDiarias, 7)
//const mejorSemana = funcionesAnalitica.mejorSemana(ventasDiarias, 7)
//const comparacion = JSON.stringify(semanaBruta) === JSON.stringify(mejorSemana)
//console.log(comparacion);

//diasAleatorios
// Creo un arreglo vacio para guardar las ventas diarias aleatorias
const diasAleatorios = [];

// Recorro 100000 veces para generar 100000 dias
for (let i = 0; i < 100000; i++) {

    // Genero una venta aleatoria entre 100 y 1000, Math.floor elimina los decimales, Math.random genera un decimal entre 0 y menos de 1
    // Multiplico por 901 para obtener 901 posibles valores enteros (0 a 900) Y sumo 100 para que el minimo sea 100
    const venta = Math.floor(Math.random() * 901) + 100;
    // Guardo la venta generada en el arreglo
    diasAleatorios.push(venta);
}


console.time("Prueba mejorSemanaBruta")
const semanaBruta = funcionesAnalitica.mejorSemanaBruta(diasAleatorios, 7)
console.timeEnd("Prueba mejorSemanaBruta")

console.time("Prueba mejorSemana")
const mejorSemana = funcionesAnalitica.mejorSemana(diasAleatorios, 7)
console.timeEnd("Prueba mejorSemana")

const comparacion = JSON.stringify(semanaBruta) === JSON.stringify(mejorSemana)
console.log(comparacion);


//--------- PRUEBA PAR MAS CERCANO -----------
console.log("")
console.log("----------- PRUEBA PARMASCERCANO -----------")
console.log(funcionesAnalitica.parMasCercano(catalogo, 100000));
console.log(funcionesAnalitica.parMasCercano(catalogo, 140000));
console.log(funcionesAnalitica.parMasCercano(catalogo, 40000));

// ---------------------------------  Errores reportados --------------------------------------
//ERROR 1, Bogota aparecia dos veces
const ciudadesPruebas = {
    Bogotá : 10000,
    BOGOTÁ : 20000
}
console.log("")
console.log(" ERRORES REPORTADOS")
console.log(ciudadesPruebas)

const ciudadesNormalizadas = {
    [funcionesAnalitica.normalizar(" Bogota ")]: 10000
}
ciudadesNormalizadas[funcionesAnalitica.normalizar(" BoGOTA")] += 20000
console.log("");
console.log(" SOLUCION ERROR 1");
console.log(ciudadesNormalizadas);
console.log(" ")

//ERROR 2, DIA SIN VENTAS TICKETPROMEDIO IGUAL A NaN
const totalDia = 0
const cantidadVentas = 0
const promedio = totalDia/cantidadVentas
console.log(" ERROR 2");
console.log(promedio);
console.log(" ");


//SOLUCION ERROR 2
console.log("SOLUCION ERROR 2");
const Promedio = funcionesAnalitica.ventasDelDia(ventas, "2026-09-10")
console.log(funcionesAnalitica.ticketPromedio(Promedio));




