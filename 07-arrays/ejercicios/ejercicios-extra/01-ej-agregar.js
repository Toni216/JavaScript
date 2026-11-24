"use strict"

{ // 1.1
    /**
     * Con const versiones = ["1.19.2"];, añade "1.20.1" al final y "1.18.2" al principio.
     * Resultado: ["1.18.2", "1.19.2", "1.20.1"]
     */
    const versiones = ["1.19.2"];
    versiones.push("1.20.1");
    versiones.unshift("1.18.2");
    console.log(versiones);
}

{ // 1.2
    /**
     * Con const loaders = ["forge", "fabric"];, inserta "neoforge" entre los dos usando splice.
     */
    const loaders = ["forge", "fabric"];
    loaders.splice(1, 0, "neoforge");
    console.log(loaders)
}

{ // 1.3
    /**
     * Predecir
     */
    const a = [1];
    const r = a.push(2, 3);
    console.log(r, a); // [1] [1, 2, 3] X 3 [1, 2, 3]
    // se me olvida que esa interaccion devuelve length.
}

{ // 1.4
    /**
     * Con const pack = ["Create", "Jade"];, mete "Sodium" e "Iris" en la posición 1 con una sola llamada.
     */
    const pack = ["Create", "Jade"];
    pack.splice(1, 0, ["Sodium", "Iris"])
    console.log(pack[1])
}

