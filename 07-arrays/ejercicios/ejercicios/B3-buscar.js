const mods = [
  { id: 1, nombre: "PrefixTag", loader: "forge",  version: "1.20.1", descargas: 12500, activo: true },
  { id: 2, nombre: "DGTF",      loader: "forge",  version: "1.20.1", descargas: 3400,  activo: false },
  { id: 3, nombre: "Sodium",    loader: "fabric", version: "1.20.1", descargas: 45000, activo: true },
  { id: 4, nombre: "Iris",      loader: "fabric", version: "1.19.2", descargas: 870,   activo: true },
  { id: 5, nombre: "Create",    loader: "forge",  version: "1.19.2", descargas: 30000, activo: true },
  { id: 6, nombre: "QSL",       loader: "quilt",  version: "1.20.1", descargas: 9800,  activo: false },
];

// 3.1
const buscarPorNombre = (mods, nombre) => {
    return mods.find(mod => mod.nombre === nombre)?.id;
}

console.log(buscarPorNombre(mods, "Sodium"))
console.log(buscarPorNombre(mods, "Optifine"))

// 3.2
const posicionPorId = (mods, id) => {
    return mods.findIndex(mod => mod.id === id);
}

console.log(posicionPorId(mods, 5))
console.log(posicionPorId(mods, 99))

// 3.3
const hayInactivos = mods => mods.some(m => {
    return m.activo;
})

const todosCompatibles = (mods, version) => {
    return mods.every(m => 
        m.version === version
    )
}

console.log(hayInactivos(mods));
console.log(todosCompatibles(mods, "1.20.1"));
console.log(todosCompatibles(mods.filter(m => m.version === "1.20.1"), "1.20.1"));
console.log(todosCompatibles([], "1.20.1")	);

// 3.4
const soportaVersion = (versiones, version) => {
    return versiones.includes(version)
}

console.log(soportaVersion(["1.19.2", "1.20.1"], "1.20.1")) // true
console.log(soportaVersion(["1.19.2", "1.20.1"], "1.21")) // false

// 3.5
// a. con some
// b. lo mismo que hice en 3.1 pero con los valores cambiados, en vez de nombre, id y en vez de id, nombre.
// c. con filter
// d. findIndex

