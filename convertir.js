let arrayDivisas = [] 

window.onload = async function() {
    arrayDivisas = await consultar()
    llenarDesplegable()
}

async function consultar() {
    const endpoint = "https://co.dolarapi.com/v1/cotizaciones"
    const resultado = await fetch(endpoint)
    return resultado.json()
}

function llenarDesplegable() {
    let select = document.getElementById("opcionesDivisas")
    select.innerHTML = "" 

    arrayDivisas.map(divisa => {
        let opcion = document.createElement("option")
        opcion.value = divisa.ultimoCierre 
        opcion.text = divisa.nombre
        select.append(opcion)
    })
}

function convertir() {
    let parrafo = document.getElementById("resultado")
    let valor = document.getElementById("valor").value
    
    let select = document.getElementById("opcionesDivisas")
    let valorDivisaSeleccionada = select.value
    let nombreDivisaSeleccionada = select.options[select.selectedIndex].text

    if (valor === "" || valor <= 0) {
        parrafo.innerHTML = "Por favor ingresa un valor válido."
        return
    }

    let conversion = valor / valorDivisaSeleccionada
    
    parrafo.innerHTML = `${conversion.toFixed(4)} ${nombreDivisaSeleccionada}`
}