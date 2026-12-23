"use strict";

{ // 8.1
    /**
     * Predecir
     */
    try {
        console.log("A"); // A V
        throw new Error("fallo");
        console.log("B");
    } catch (e) {
        console.log("C", e.message); // Cfallo X C fallo - la idea es la misma pero con espacio xd
    }
    console.log("D"); // D V
}

{ // 8.2
    /**
     * Escribe dividir(a, b), que lance un error con el mensaje 
     * "No se puede dividir entre 0" si b es 0. 
     * Llámala dentro de un try/catch que imprima el mensaje.
     */
    const dividir = (a, b) => {
        if (b === 0) {
            throw new Error("No se puede dividir entre 0")
        }

        return a/b;
    }

    try {
        console.log(dividir(10, 2));
    } catch(e) {
        console.log(e.message);
    }

    try {
        console.log(dividir(1, 0));
    } catch(e) {
        console.log(e.message);
    }
}

{ // 8.3
    /**
     * Escribe validarMod(mod):
     *  - Si no tiene nombre → lanza "Falta el nombre".
     *  - Si descargas no es un número → lanza "Descargas no es un número".
     *  - Si todo está bien → devuelve true.
     * Pruébala con estos tres mods, cada uno en su propio try/catch:
     */
    /**
     * { nombre: "Create", descargas: 30000 }   // true
     * { descargas: 100 }                        // Falta el nombre
     * { nombre: "Jade", descargas: "muchas" }   // Descargas no es un número
     */
    const validarMod = mod => {
        if(!mod.nombre) {
            throw new Error("Falta el nombre.");
        };
        if (typeof mod.descargas !== 'number') {
            throw new Error("Descargas no es un número.");
        };
        return true;
    }
    try {
        console.log(validarMod({ nombre: "Create", descargas: 30000 }));
    } catch (e) {
        console.log(e.message)
    }
    try {
        console.log(validarMod({ descargas: 100 }));
    } catch (e) {
        console.log(e.message)
    }
    try {
        console.log(validarMod({ nombre: "Jade", descargas: "muchas" }));
    } catch (e) {
        console.log(e.message)
    }
}

{ // 8.4
    /**
     * Usa la función de tu 10-try-catch.js tal cual y predecir:
     */
    function sumaTodo(arr) {
    if (!Array.isArray(arr)) {
        throw new Error('El parámetro no es un array.')
    }
    return arr.reduce((acc, el) => {
        if (typeof el !== 'number' || Number.isNaN(el)) {
            throw new Error(`Elemento ${el} no es un número.`)
        }
        return acc + el;
    }, 0);
    }
    try {
        console.log(sumaTodo(["Rajoy", 2]));
    } catch (e) {
        console.log(e.message); // Elemento Rajoy no es un número. X Rajoy2
        // Reduce no tenía ningún iniciador, al añadir el ", 0" queda solucionado.
    }
}