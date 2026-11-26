const forge = ["Create", "Jade"];
const fabric = ["Sodium", "Iris"];
const v = ["1.16.5", "1.18.2", "1.19.2", "1.20.1", "1.21"]

{ // 8.1
    /**
     * Junta forge y fabric (de la sección 7) con spread, poniendo "QSL" en medio.
     * Resultado: ["Create", "Jade", "QSL", "Sodium", "Iris"]
     */
    const todo = [...forge, "QSL", ...fabric];
    console.log(todo)
}

{ // 8.2
    /**
     * Copia v con spread, añade "1.21.1" a la copia y comprueba que v no cambia
     */
    const copia = [...v, "1.21.1"];
    console.log(copia)
}

{ // 8.3
    /**
     * Predecir
     */
    const a = [{ n: 1 }];
    const b = [...a];
    b[0].n = 99;
    console.log(a[0].n); // 1 X 99, copia superficial, el array es distinto pero los objetos de dentro no.
}

{ // 8.4
    /**
     * Escribe agregarAlFinal(lista, elemento), 
     * que devuelva un array nuevo con el elemento al final, 
     * sin mutar lista.
     */
    const lista = ["a"];
    const agregarAlFinal = (lista, elemento) => [...lista, elemento];
    console.log(agregarAlFinal(["a"], "b"))
    console.log(lista)
}
