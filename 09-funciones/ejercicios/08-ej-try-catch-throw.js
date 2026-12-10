{ // 8.1
    /**
     * Predecir
     */
    try {
        console.log("A"); // A
        throw new Error("fallo");
        console.log("B");
    } catch (e) {
        console.log("C", e.message);
    }
    console.log("D");
}