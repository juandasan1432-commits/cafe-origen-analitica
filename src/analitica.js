//const {ventas} = require ("./datos")

const { ventas, ventasDiarias } = require("./datos");
const { catalogo } = require("./catalogo")


//calcula el total de una venta (objeto)
function valorVenta(venta) {
    return venta.cantidad * venta.precio

}

// calcula el total de todas la ventas
function totalVendido(ventas) {
    let total = 0;

    for (const venta of ventas) {
        total = total + valorVenta(venta)
    }

    return total
}

//calcula las unidades vendidas
function unidadesVendidas(ventas) {
    let vendidas = 0;
    for (const venta of ventas) {
        vendidas = vendidas + venta.cantidad
    }
    return vendidas
}

//calcula la venta mayor
function ventaMayor(ventas) {
    let valor = 0
    let posicion = null

    for (const venta of ventas) {

        if (valor === 0 || valorVenta(venta) > (valor)) {
            valor = valorVenta(venta)
            posicion = venta
        }
    }
    return { valor, posicion }
}


//calcula el ticket promedio
function ticketPromedio(ventas) {
    let totalVentas = 0;
    let ventasValidas = 0;

    for (const venta of ventas) {
        if (venta.cantidad > 0) {
            totalVentas = totalVentas + valorVenta(venta)
            ventasValidas++
        }
    }
    if (ventasValidas === 0) {
        return 0
    }

    totalVentas = (totalVentas / ventasValidas)

    return totalVentas
}


//normalizo las palabras
function normalizar(palabra) {

    //normalizo cualquier palabra, quito espacios sobrantes, las pongo en miniscula,pongo las tildes como caracter y despues borro todos los caracteres extraños
    return palabra.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
}

//calcula el total de las ventasPorCiudad
function ventasPorCiudad(ventas, ciudad) {
    // Venta total de la ciudad que es igual al parametro
    let totalciudad = 0;
    for (const venta of ventas) {

        //normalizo la ciudad que entregue como parametro y normalizo la ciudad del objeto que voy a sacar, solo si es igual.
        if (normalizar(ciudad) === normalizar(venta.ciudad)) {

            totalciudad = totalciudad + valorVenta(venta)
        }
    }

    return totalciudad
}

//calcular con metodos totalVendidoM
function totalVendidoM(ventas) {
    return ventas.reduce((acumulador, actual) => {
        return acumulador += valorVenta(actual)
    }, 0)
}

//unidadesVendidasM
function unidadesVendidasM(ventas) {
    return ventas.reduce((acumulador, actual) => {
        return acumulador += actual.cantidad
    }, 0)
}

//ventasPorCiudadM
function ventasPorCiudadM(ventas, ciudad) {
    return ventas
        .filter((venta) => normalizar(venta.ciudad) === normalizar(ciudad))
        .reduce((acumulador, actual) => acumulador += valorVenta(actual), 0)
}

//totalVentasPorCiudad
function totalPorCiudad(ventas) {

    const totales = ventas.reduce((acumulador, venta) => {
        const ciudades = normalizar(venta.ciudad)

        if (acumulador [ciudades] === undefined) {
            acumulador [ciudades] = 0
        }
        acumulador[ciudades] += valorVenta(venta)
        return acumulador
    }, {})
    return totales
}
//console.log(totalPorCiudad(ventas));


//unidadesPorProducto
function unidadesPorProducto(ventas) {

    const UnidadesProducto = ventas.reduce((acumulador, venta) => {
        const producto = normalizar(venta.producto)

        if (acumulador[producto] === undefined) {
            acumulador[producto] = 0
        }

        acumulador[producto] += venta.cantidad

        return acumulador
    }, {})

    return UnidadesProducto
}

//topProductosPorValor
function topProductosPorValor(ventas, k) {
    const valorProductos = ventas.reduce((acumulador, venta) => {
        const producto = normalizar(venta.producto)
        if (acumulador[producto] === undefined) {
            acumulador[producto] = 0;
        }
        acumulador[producto] += valorVenta(venta)
        return acumulador
    }, {})

    const ordenarProductos = Object.entries((valorProductos))
    ordenarProductos.sort((a, b) => {
        return b[1] - a[1]
    })

    //se mostrara en pantalla el ranking de los productos que el cliente escoja
    //(ventas,3) se mostrara el top 3 de productos
    const productosOrdenados = ordenarProductos.slice(0, k)
    return productosOrdenados

}

//funcion para transformar los numeros de la tabla ventasPorCiudad en region colombia y separe con .
//y que me agrege una propiedad (clave) adelante de cada ciudad y cada valor
function valoresCiudadFormateado(ventas) {

    //guardo el objeto que me da totalPorCiudad con todas las ciudades y sus valores
    const objetoCiudades = totalPorCiudad(ventas)

    //el objeto con todas las ciudades, lo convierto en mini objetos clave par y valor con obj.entries -- con el .map paso posicion por posicion y creo un nuevo arreglo con la cualidades que pida mi funcion
    //mi funcion le doy el parametro actual
    const valorFormateado = Object.entries(objetoCiudades).map((actual) => {

        //retorna un objeto por cada vuelta con la propiedad ciudad para la posicion[0] de mis mini objetos.
        //y con la propiedad totalvendido para la posicion[1] de mis mini objetos y le agrega el locale para separar los numeros segun la region (colombia)
        return { ciudad: actual[0], totalvendido: actual[1].toLocaleString("es-CO") }
    })

    //fuera de la arrow function me retorna valorFormateado, a mi funcion grande valoresCiudadFormateado 
    return valorFormateado
}

//funcion para transformar los numeros de la tabla ventas topProductosPorValor en region colombia y separe con .
//y que me agrege una propiedad (clave) adelante de cada producto y cada valor
function valoresProductosFormateados(ventas, k) {

    const objetoProductosValor = topProductosPorValor(ventas, k)

    const valorFormateado = objetoProductosValor.map((actual) => {
        return { productos: actual[0], totalvendido: actual[1].toLocaleString("es-CO") }
    })
    return valorFormateado
}

//VentasDelDia
function ventasDelDia(ventas, fecha) {
    const fechasIguales = ventas.filter((actual) => {
        if (fecha === actual.fecha) {
            return actual
        }
    })
    return fechasIguales
}

//primeraVenta funcion de complejidad costante
function primeraVenta(ventas, contador) {
    const primera = ventas[0]
    contador.visitas++
    return primera
}

//funcion que calcula los clientes recurrentes
function clientesRecurrentes(ventas) {
    const recurrentes = [];

    for (let i = 0; i < ventas.length; i++) {
        for (let j = i + 1; j < ventas.length; j++) {
            if (
                ventas[i].cliente === ventas[j].cliente &&
                !recurrentes.includes(ventas[i].cliente)
            ) {
                recurrentes.push(ventas[i].cliente);
            }
        }
    }

    return recurrentes;
}
//console.log(clientesRecurrentes(ventas));



//funcion totalCiudadCadena 
function totalCiudadCadena(ventas, ciudad) {
    const ciudadBuscadaNorm = normalizar(ciudad)
    const ciudadesArreglo = ventas.map((venta) => {
        const ciudadesNormalizadas = normalizar(venta.ciudad)
        return {
            ...venta,
            ciudad: ciudadesNormalizadas
        }
    })
    const ciudadFiltrada = ciudadesArreglo.filter((venta) => {
        return venta.ciudad === ciudadBuscadaNorm
    })

    const valorDeVenta = ciudadFiltrada.map((venta) => {
        return valorVenta(venta)
    })

    const totalVentas = valorDeVenta.reduce((acumulador, venta) => {
        return acumulador += venta
    }, 0)
    return totalVentas
}
//console.log("medellin:", totalCiudadCadena(ventas,"medellin"));

//totalCiudadPorUnaPasada
function totalCiudadUnaPasada(ventas, ciudad) {
    let acumulador = 0
    const ciudadNormalizada = normalizar(ciudad)
    for (const venta of ventas) {
        const ciudadNorm = normalizar(venta.ciudad)
        if (ciudadNorm === ciudadNormalizada) {
            const ventaValor = valorVenta(venta)
            acumulador += ventaValor
        }
    }
    return acumulador

}
//console.log("medellin", totalCiudadUnaPasada(ventas,"medellin"));

//funcion clientesRecurrentesSet
function clientesRecurrentesSet(ventas) {
    const vistos = new Set()
    const recurrentes = new Set()

    for (const venta of ventas) {
        const clientes = venta.cliente
        if (vistos.has(clientes)) {
            recurrentes.add(clientes)
        }
        vistos.add(clientes)
    }
    const resultado = [...recurrentes]
    return resultado
}
//console.log(clientesRecurrentesSet(ventas));


//funcion comprasPorCliente
function comprasPorCliente(ventas) {
    const compras = new Map()

    for (const venta of ventas) {
        const cliente = venta.cliente
        if (compras.has(cliente)) {
            const cantidad = compras.get(cliente)
            compras.set(cliente, cantidad + 1)
        }
        else {
            compras.set(cliente, 1)
        }
    }
    return compras
}
//console.log(comprasPorCliente(ventas));


//funcion clientesRecurrentesMap
function clientesRecurrentesMap(ventas) {
    const compras = comprasPorCliente(ventas)
    const recurrentes = []

    for (const [cliente, cantidad] of compras) {
        if (cantidad >= 2) {
            recurrentes.push(cliente)
        }
    }
    return recurrentes
}
//console.log(clientesRecurrentesMap(ventas));


//funcion comboRegalo(catalogo,valor) 
function comboRegalo(catalogo, valor) {
    for (let i = 0; i < catalogo.length; i++) {
        for (let j = i + 1; j < catalogo.length; j++) {
            const suma = catalogo[i].precio + catalogo[j].precio
            if (suma === valor) {
                return [
                    catalogo[i], catalogo[j], { total: suma }
                ]
            }
        }
    }
    return null
}
//console.log(comboRegalo(catalogo,1000))


// Funcion productoEstrellaPorCiudad(ventas)
function productoEstrellaPorCiudad(ventas) {

    // Map principal donde guardo cada ciudad y sus productos
    const ciudades = new Map();

    // Recorro todas las ventas para contar los productos por ciudad
    for (const venta of ventas) {

        // Normalizo la ciudad para evitar diferencias en los nombres
        const ciudad = normalizar(venta.ciudad);

        // Si la ciudad no existe, le creo un Map vacío para sus productos
        if (!ciudades.has(ciudad)) {
            ciudades.set(ciudad, new Map());
        }

        // Recupero el Map de productos de la ciudad actual
        const todosLosProductos = ciudades.get(ciudad);

        // Obtengo el producto de cada venta
        const producto = venta.producto;

        // Si el producto existe, aumento su contador en 1
        if (todosLosProductos.has(producto)) {
            //guardo en cantidadProducto el valor de la clave producto, y su valor es la cantidad de veces que aparece en esa ciudad
            const cantidadProducto = todosLosProductos.get(producto);
            todosLosProductos.set(producto, cantidadProducto + 1);

        } else {
            // Si es nuevo, lo guardo con una aparicion
            todosLosProductos.set(producto, 1);
        }
    }

    // Objeto donde guardo el producto estrella de cada ciudad
    const productosEstrellas = {};

    // Recorro cada ciudad y su Map de productos
    for (const [ciudad, todosLosProductos] of ciudades) {

        // Variables donde voy a meter el producto con más apariciones
        let productoGanador = null;
        let maxCantidad = 0;

        // Recorro cada producto y su cantidad de apariciones
        for (const [producto, cantidad] of todosLosProductos) {

            // Si encuentro una cantidad mayor a maxcantidad, actualizo las dos variables 
            if (cantidad > maxCantidad) {
                maxCantidad = cantidad;
                productoGanador = producto;
            }
        }

        // Guardo el producto ganador y su cantidad en cada ciudad
        productosEstrellas[ciudad] = {
            producto: productoGanador,
            cantidad: maxCantidad
        };
    }

    // Devuelvo los productos estrella de todas las ciudades
    return productosEstrellas;
}
//console.table(productoEstrellaPorCiudad(ventas))


//funcion primerClienteUnico(ventas)
function primerClienteUnico(ventas) {
    const conteos = new Map()

    for (const venta of ventas) {
        const cliente = venta.cliente

        if (conteos.has(cliente)) {
            const cantidad = conteos.get(cliente)
            conteos.set(cliente, cantidad + 1)
        }
        else {
            conteos.set(cliente, 1)
        }
    }
    for (const [cliente] of conteos) {
        const recurrencia = conteos.get(cliente)

        if (recurrencia === 1) return cliente
    }
    return null
}
//console.log(primerClienteUnico(ventas))
//console.log(primerClienteUnico([]))


//funcion mejorSemanaBruta
function mejorSemanaBruta(dias, k) {
    if (k > dias.length || k <= 0) return null

    //cree dos variables para guardar los dos mejores resultados, -infinity es para que cualquier valor que sea positivo me quede como el maxtotal.
    let maxTotal = -Infinity
    let mejorInicioSemana = 0

    for (let i = 0; i <= dias.length - k; i++) {
        let suma = 0
        for (let j = i; j < i + k; j++) {
            suma += dias[j]
        }
        if (suma > maxTotal) {
            maxTotal = suma
            mejorInicioSemana = i
        }
    }
    return {
        totalMejorSemana: maxTotal,
        inicioMejorSemana: mejorInicioSemana + 1
    }
}
//console.log(mejorSemanaBruta(ventasDiarias, 7))


//funcion mejorSemana
function mejorSemana(dias, k) {
    if (k > dias.length || k <= 0) return null
    let sumaVentana = 0

    for (let i = 0; i < k; i++) {
        sumaVentana += dias[i]
    }
    let maxTotal = sumaVentana
    let mejorInicioSemana = 0

    for (let j = k; j < dias.length; j++) {
        sumaVentana -= dias[j - k]
        sumaVentana += dias[j]

        if (sumaVentana > maxTotal) {
            maxTotal = sumaVentana
            mejorInicioSemana = j - k + 1
        }
    }
    return {
        totalMejorSemana: maxTotal,
        inicioMejorSemana: mejorInicioSemana + 1
    }
}
//console.log(mejorSemana(ventasDiarias, 7))


//funcion ParMasCercano 
function parMasCercano(precios, preosupuesto) {
    const ordenados = [...precios].sort((a, b) => a.precio - b.precio);
    let izquierda = 0
    let derecha = ordenados.length - 1

    let mejorSuma = -Infinity
    let mejorPar = null

    while (izquierda < derecha) {
        const suma = ordenados[izquierda].precio + ordenados[derecha].precio
        if (suma > preosupuesto) {
            derecha--
        }
        else {
            if (suma > mejorSuma) {
                mejorSuma = suma
                mejorPar = [ordenados[izquierda], ordenados[derecha]]
            }
            izquierda++
        }
    }
    if (mejorPar === null) {
        return null;
    }
    return { mejorPar, mejorSuma }

}
//console.log(parMasCercano(catalogo, 100000));




module.exports = { valorVenta, totalVendido, unidadesVendidas, ventaMayor, ticketPromedio, ventasPorCiudad, normalizar, totalVendidoM, unidadesVendidasM, ventasPorCiudadM, totalPorCiudad, unidadesPorProducto, topProductosPorValor, valoresCiudadFormateado, valoresProductosFormateados, ventasDelDia, primeraVenta, clientesRecurrentes, totalCiudadCadena, totalCiudadUnaPasada, clientesRecurrentesSet, clientesRecurrentesMap, productoEstrellaPorCiudad, primerClienteUnico, mejorSemanaBruta, mejorSemana, parMasCercano }