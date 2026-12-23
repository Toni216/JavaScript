"use strict";

function presentar(saludo, emoji) {
  return `${saludo}, soy ${this.nombre} ${emoji}`;
}
const steve = { nombre: "Steve" };

{ // 10.1
    /**
     * Usa call para que devuelva "Hola, soy Steve ⛏️".
     */
    console.log(presentar.call({...steve}, 'Hola', '⛏️'));
}

{ // 10.2
    /**
     * Lo mismo con apply, teniendo los argumentos en un array: 
     * const args = ["Buenas", "🧱"];
     */
    const args = ["Buenas", "🧱"];
    console.log(presentar.apply(steve, args));
}

{ // 10.3
    /**
     * Usa bind para crear presentarSteve y llámala dos veces con argumentos distintos. 
     * ¿En qué se diferencia bind de call?
     */
    const presentarSteve = presentar.bind(steve);
    console.log(presentarSteve('Hola', '⛏️'));
    console.log(presentarSteve("Buenas", "🧱"));

    // call lo cambia para el momento, bind lo cambia en general para siempre
}

{ // 10.4
    /**
     * Arregla el 9.2 con bind, para que saludo() devuelva "Soy Steve".
     */
    const jugador = {
        nombre: "Steve",
        saludar() {
            return `Soy ${this.nombre}`;
        },
    };
    const saludo = jugador.saludar.bind(jugador);
    // mi primer intento fue este xd
    // const saludo = jugador.saludar(jugador.nombre); 
    // console.log(saludo);
    console.log(saludo());
}