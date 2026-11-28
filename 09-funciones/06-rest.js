const suma = (a, b, ...rest) => {
    console.log(rest);
}

// suma(1, 2, 3, 4, 5, 6, 7);

function logMsg(desc, ...msgs) {
    for (let msg of msgs) {
        console.log(desc, msg);
    }
}

// logMsg('Servidor:', 'Error 1', 'Petición Aceptada', 'socket activo')
let mensajes = ['Error 1', 'Petición Aceptada', 'socket activo']
logMsg('Cliente móvil:', ...mensajes, 'Otro error!')