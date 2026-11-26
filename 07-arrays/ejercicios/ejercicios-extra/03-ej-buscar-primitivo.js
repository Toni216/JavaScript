const versiones = ["1.19.2", "1.20.1", "1.19.2", "1.21"];

{ // 3.1
    /**
     * 3.1 ¿En qué posición aparece "1.19.2" por primera vez? ¿Y por última?
     */
    const primeraVez = versiones.indexOf("1.19.2");
    const ultimaVez = versiones.lastIndexOf("1.19.2")

    console.log(primeraVez, ultimaVez);
}

{ // 3.2
    /**
     * ¿Está "1.18.2"? Usa el método que devuelve directamente true o false.
     */
    const existe = versiones.includes("1.18.2");
    console.log(existe)
}

{ // 3.3
    /**
     * Busca "1.19.2" empezando desde la posición 1.
     */
    const busca = versiones.indexOf("1.19.2", 1)
    console.log(busca)
}

{ // 3.4
    // Predecir
    console.log(versiones.indexOf("1.20")); // -1 V
    console.log([1, 2, 3].includes("2")); // false V
}

{ // 3.5
    /**
     * Escribe quitarVersion(lista, version). 
     * Si la versión existe, la quita (con indexOf + splice); 
     * si no existe, no hace nada.
     */
    // function quitarVersion(lista, version) {
    //     const indice = lista.indexOf(version);
    //     if (indice !== -1) {
    //         lista.splice(indice, 1)
    //     }
    //     return lista;
    const quitarVersion = (lista, version) => {
        const indice = lista.indexOf(version);
        if (indice !== -1) {
            lista.splice(indice, 1);
        }
        return lista;
    }
    console.log(quitarVersion(versiones, "1.20.1"))
}