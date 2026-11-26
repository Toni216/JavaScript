{ // 10.1
    /**
     * Ordena alfabéticamente ["Sodium", "Create", "Iris"].
     */
    const desordenado = ["Sodium", "Create", "Iris"];
    const ordenado = desordenado.sort();
    console.log(ordenado)
}

{ // 10.2
    /**
     * Predecir
     */
    console.log(["b", "a", "C"].sort()); // ["C", "a", "b"]; V
}

{ // 10.3
    /**
     * Ordena [40, 5, 100, 1] de menor a mayor, y después de mayor a menor.
     */
    const array = [40, 5, 100, 1];

    const menorMayor = array.sort((a, b) => a - b);
    console.log(menorMayor);

    const mayorMenor = array.sort((a, b) => b - a);
    console.log(mayorMenor);
}

{ // 10.4
    /**
     * Invierte el orden de ["1.18", "1.19", "1.20"].
     */
    const invertido = ["1.18", "1.19", "1.20"].reverse();
    console.log(invertido);
}

{
    /**
     * Con los jugadores de la sección 5, crea ranking:
     * una copia ordenada por nivel de mayor a menor, sin tocar jugadores.
     */
    const jugadores = [
        { id: 1, nombre: "Steve", nivel: 12 },
        { id: 2, nombre: "Alex",  nivel: 30 },
        { id: 3, nombre: "Notch", nivel: 30 },
    ];

    const copiaOrdenada = [...jugadores].sort((a, b) => b.nivel - a.nivel);
    console.log(copiaOrdenada)
}

