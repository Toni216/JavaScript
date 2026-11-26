const jugadores = [
  { id: 1, nombre: "Steve", nivel: 12 },
  { id: 2, nombre: "Alex",  nivel: 30 },
  { id: 3, nombre: "Notch", nivel: 30 },
];

{ // 5.1
    /**
     * Consigue el jugador con id 2.
     */
    // const resultado = jugadores.find(function(jugador) {
    //     return jugador.id === 2;
    // });
    const jugador = jugadores.find(j => j.id === 2)
    // console.log(resultado)
    console.log(jugador)
}

{ // 5.2
    /**
     * ¿En qué posición está "Notch"?
     */
    const posición = jugadores.findIndex(j => j.nombre === "Notch");
    console.log(posición)
}

{ // 5.3
    /**
     * Consigue el primer jugador con nivel 30. ¿Sale Alex o Notch?
     */
    const primero = jugadores.find(j => j.nivel >= 30);
    console.log(primero);
}

{ // 5.4
    /**
     * Predecir
     */
    console.log(jugadores.find(j => j.nivel > 100)); // undefined V
    console.log(jugadores.findIndex(j => j.nivel > 100)); // -1 V
}

{ // 5.5
    /**
     * Borra a Steve usando findIndex + splice.
     */
    const borrar = () => {
        const indice = jugadores.findIndex(j => j.nombre === "aaaaa")
        if (indice !== -1)
            jugadores.splice(indice, 1);
    }
    borrar();
    console.log(jugadores);
}

