"use strict";

{ // 9.1
    /**
     * Predecir
     */
    const jugador = {
        nombre: "Steve",
        saludar() {
            return `Soy ${this.nombre}`;
        },
    };
    console.log(jugador.saludar());// Soy Steve V
}

{ // 9.2
    /**
     * Con el jugador del 9.1, predecir (con "use strict";):
     */
    const jugador = {
        nombre: "Steve",
        saludar() {
            return `Soy ${this.nombre}`;
        },
    };
    const saludo = jugador.saludar;
    // console.log(saludo()); // undefinned X Error
}

{ // 9.3
    /**
     * Predecir
     */
    function Mod(nombre) {
        this.nombre = nombre;
    }
    const m = new Mod("Iris");
    console.log(m.nombre); // Iris
    // const roto = Mod("Iris"); // esto no hace nada, es un constructor, tiene que utilizar new Mod() X Error
    // Básicamente al no poner new es una llamada normal y this es undefined, no pudiendo añadir nombre.
}

{
    /**
     * Resume en tu archivo, con tus palabras, qué vale this en estos cuatro casos:
     *  a) dentro de un método llamado como objeto.metodo()
     *  b) dentro de una función normal llamada sola, con "use strict"
     *  c) dentro de una función llamada con new
     *  d) dentro de una función flecha
     */
    /**
     * a) aqui si no entiendo mal, sería algo como mod.actualizar(this.version)
     * yo creo que aquí this mira al padre mod y mete una version nueva (?)
     * aqui this vale lo que valga en el padre
     */
    /**
     * b) de nuevo, si no entiendo mal, debería valer lo mismo, tipo si es mod(nombre) { this.nombre = nombre }
     * debería ser lo mismo (?)
     */
    /**
     * c) aquí this se encarga de poner un nombre a un objeto nuevo. (nombre o cualquier valor obviamente)
     */
    /**
     * d) aquí no vale nada por si sola ya que la función flecha no tiene this, vería lo del padre si tiene o window.
     */
}