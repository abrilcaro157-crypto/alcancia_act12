document.addEventListener('DOMContentLoaded', (event) => {
 //DOMContentLoaded, asegura que todos los elementos HTML, existan antes de que el js
    cargarDatos();
});

let saldo = 0;
let listaDeMovimientos = [];
const keySaldo = 'alcancia_saldo';
const keyMovi = 'alcancia_movimientos';

function cargarDatos() {
    const saldoGuardado = localStorage.getItem(keySaldo);
    const movimientosGuardados = localStorage.getItem(keyMovi);

    if (saldoGuardado) {
        saldo = parseFloat(saldoGuardado);
    }

    if (movimientosGuardados) {
        // convertir el texto de localStorage a un array de JavaScript
        listaDeMovimientos = JSON.parse(movimientosGuardados);
    }
    
    actualizarInterfaz();
}

function guardarDatos() {
    // guardar el saldo como texto
    localStorage.setItem(keySaldo, saldo.toString());
    // guardar los movimientos como texto JSON
    localStorage.setItem(keyMovi, JSON.stringify(listaDeMovimientos));
}

function actualizarInterfaz() {
    // muestra el saldo actual en la etiqueta span"saldoTotal"
    document.getElementById('saldoTotal').textContent = saldo.toFixed(2);
    
    // limpia la lista antes de volver a renderizar
    const listaUI = document.getElementById('listaMovimientos');
    listaUI.innerHTML = '';

    // información de los movimientos ya hechos
    listaDeMovimientos.forEach(movimiento => {
        const li = document.createElement('li');
        li.textContent = `${movimiento.fecha} - ${movimiento.tipo}: $${movimiento.cantidad.toFixed(2)}`;
        
        // es para agregar clase CSS y poner color color 
        if (movimiento.tipo === 'Ahorro') {
            li.classList.add('ahorro');
        } else {
            li.classList.add('retiroItem');
        }
        
        listaUI.appendChild(li);
    });
}

function registrarMovimiento(tipo, cantidad) {
    //= new Date():almacena la fecha y hora exactas en el momento en que se ejecuta (constructor de js)
    //.toLocaleString(): toma la información del  Date y la convierte en una cadena de texto
    const fechaActual = new Date().toLocaleString();
    const nuevoMovimiento = {
        tipo: tipo, cantidad: cantidad, fecha: fechaActual
    };
    // Añadir el nuevo movimiento al principio del array para que salga primero
    listaDeMovimientos.unshift(nuevoMovimiento);
}

//funcion para agregar dinero a la cuenta
function agregarDinero(cantidad) {
    saldo += cantidad;//+= hace la suma entre las variables saldo y cantidad
    registrarMovimiento('Ahorro', cantidad);
    guardarDatos();
    actualizarInterfaz();
}

//función para poder retirar el dinero 
function retirarDinero() {
    const inputRetiro = document.getElementById('cantidadRetiro');
    const cantidad = parseFloat(inputRetiro.value);

    //muestra una alerta si pones una cantidad negativa
    if (isNaN(cantidad) || cantidad <= 0) {
        //isNaN= muestra un valor que no es posible representar de manera númerica
        alert("Por favor ingrese una cantidad válida.");
        return;
    }
    //muestra una alerta si no tienes dinero ahorrado y quieres retirar
    if (cantidad > saldo) {
        alert("Parece que no cuentas con el saldo suficiente para retirar.");
        return;
    }
    saldo -= cantidad;//-= hace la resta entre las variables saldo y cantidad
    registrarMovimiento('Retiro', cantidad);
    guardarDatos();
    actualizarInterfaz();
    inputRetiro.value = ''; // Limpia el input después del retiro
}