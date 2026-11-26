const mods = [
  { nombre: "Create", activo: true,  version: "1.20.1" },
  { nombre: "Jade",   activo: false, version: "1.20.1" },
  { nombre: "Sodium", activo: true,  version: "1.21" },
];

const jugadores = [
  { id: 1, nombre: "Steve", nivel: 12 },
  { id: 2, nombre: "Alex",  nivel: 30 },
  { id: 3, nombre: "Notch", nivel: 30 },
];

{ // 15.1
    /**
     * 15.1 Nombres de los mods activos, en mayúsculas.
     * Resultado: ["CREATE", "SODIUM"]
     */
    console.log(mods
        .filter(n => n.activo)
        .map(n => n.nombre.toUpperCase())
    )
}

{ // 15.2
    /**
     * Suma de los niveles de los jugadores con nivel 20 o más.
     * Resultado: 60
     */
    console.log(jugadores
        .filter(n => n.nivel >= 20)
        .reduce((acc, el) => acc + el.nivel, 0)
    )
}

{
    /**
     * Un string con los nombres de los mods activos separados por comas.
     * Resultado: "Create, Sodium"
     */
    console.log(mods
        .filter(a => a.activo)
        .map(n => n.nombre)
        .join(", ")
    )
}