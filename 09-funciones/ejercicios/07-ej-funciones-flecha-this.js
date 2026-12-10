"use strict";
{ // 7.1
    /**
     * Predecir
     */
    const mod = {
        nombre: "Create",
        conFlecha: () => `Hola desde ${this.nombre}`,
        conMetodo() {
            return `Hola desde ${this.nombre}`;
        },
    };
    console.log(mod.conFlecha()); // Hola desde Create X Hola desde undefined
    console.log(mod.conMetodo()); // Hola desde undefined X Hola desde Create
    // Básicamente la flecha no tiene this propio. Los métodos de un objeto, nunca con flecha.
}

{ // 7.2
    /**
     * Predecir (con "use strict";):
     */
    const pack = {
        nombre: "Apocalipsis",
        mods: ["Create", "Jade"],
        listar() {
            this.mods.forEach(function (mod) {
            console.log(`${this.nombre}: ${mod}`);
            });
        },
    };
    // pack.listar(); // Apocalipsis: Create Apocalipsis: Jade X Error. 
    // Básicamente el this aquí no funciona, tiene que ser una arrow function para que apunte arriba dentro de pack.
}

{
    /**
     * Arregla el 7.2 para que imprima Apocalipsis: Create y Apocalipsis: Jade, cambiando solo el callback.
     */
    const pack = {
        nombre: "Apocalipsis",
        mods: ["Create", "Jade"],
        listar() {
            this.mods.forEach(mod => {
                console.log(`${this.nombre}: ${mod}`);
            })
        },
    };
    pack.listar();
}