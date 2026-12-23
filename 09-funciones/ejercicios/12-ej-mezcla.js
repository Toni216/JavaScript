"use strict";

{ // 12.1
    /**
     * Escribe resumenPack(nombre, ...mods). Recibe el nombre del pack y cualquier número de mods (objetos con descargas).
     *  Si no llega ningún mod > lanza "El pack está vacío".
     *  Si no > devuelve "Apocalipsis: 2 mods, 75000 descargas".
     */
    function resumenPack(nombre, ...mods) {
        if (mods.length === 0) {
            throw new Error("El pack está vacío");
        }
        let descargasTotales = 0;
        for (let mod of mods) {
            descargasTotales += mod.descargas;
        }
        return `${nombre}: ${mods.length} mods, ${descargasTotales} descargas`;
    }
    try {
        console.log(resumenPack("Apocalipsis", { nombre: "Create", descargas: 30000 }, { nombre: "Sodium", descargas: 45000 }));
    } catch (e) {
        console.log(e.message);
    }
}

{ // 12.2
    /**
     * Completa el método rutas para que devuelva 
     * ["Apocalipsis/Create", "Apocalipsis/Jade"]. Usa map y this.
     */
    const pack = {
        nombre: "Apocalipsis",
        mods: ["Create", "Jade"],
        rutas() {
            return this.mods.map(m => `${this.nombre}/${m}`)
        },
    };
    console.log(pack.rutas())
}