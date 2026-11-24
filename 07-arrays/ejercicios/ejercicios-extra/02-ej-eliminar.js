{ // 2.1
    /**
     * Con const cola = ["Steve", "Alex", "Notch"]; (la cola para entrar al servidor), saca al primero y guárdalo en siguiente.
     * Resultado: siguiente vale "Steve" y cola queda ["Alex", "Notch"].
     */
    const cola = ["Steve", "Alex", "Notch"]
    const siguiente = cola.shift();
    console.log(cola, siguiente);
}

{ // 2.2
    /**
     * Con const historial = ["1.18.2", "1.19.2", "1.20.1"];, quita el último y guárdalo en ultima.
     */
    const historial = ["1.18.2", "1.19.2", "1.20.1"];
    const ultima = historial.pop();
    console.log(historial, ultima)
}

{ // 2.3
    /**
     * Con const mods = ["Create", "DGTF", "Sodium", "Iris"];, quita "DGTF" y "Sodium" con una sola llamada. 
     * Imprime lo que devuelve y cómo queda mods.
     */
    const mods = ["Create", "DGTF", "Sodium", "Iris"];
    const imprimir = mods.splice(1, 2);
    console.log(imprimir, mods);
}

{ // 2.4
    // Predecir
    const a = [];
    console.log(a.pop(), a); // Error X undefined []
}

{ // 2.5
    /**
     * Con const v = ["1.19.2", "1.20.4"];, cambia "1.20.4" por "1.21" usando splice.
     */
    const v = ["1.19.2", "1.20.4"];
    v.splice(1, 1, "1.21");
    console.log(v)
}