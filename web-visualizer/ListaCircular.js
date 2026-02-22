/**
 * Implementación de una Lista Circular Simple en JavaScript.
 * 
 * COMPARACIÓN CON JAVA:
 * 1. Tipado:
 *    - En Java, tendríamos que definir explícitamente los tipos (ej. `int dato` o genéricos `<T>`).
 *    - JS es de tipado dinámico, por lo que `this.dato` puede recibir cualquier tipo de valor (número, string, objeto).
 * 
 * 2. Clases y Visibilidad:
 *    - En Java, usaríamos `class Node` o `class Nodo` con atributos como `private Object dato` y `private Nodo siguiente`, y definiríamos getters/setters.
 *    - JS soporta campos privados (usando `#dato`), pero convencionalmente (o en implementaciones simples) se acceden directo.
 * 
 * 3. Gestión de Memoria:
 *    - Al igual que en Java (con su Garbage Collector), en JavaScript la memoria se gestiona automáticamente.
 *      Cuando un Nodo ya no es "alcanzable" por ninguna referencia, se elimina de memoria.
 */

class Nodo {
    // Al igual que un constructor público en Java (ej. `public Nodo(Object dato) { ... }`)
    constructor(dato) {
        this.dato = dato; // El valor almacenado
        this.siguiente = null; // En una lista circular, el último nodo apuntará al primero de la lista.
    }
}

class ListaCircular {
    // Constructor de la lista (equivalente a `public ListaCircular() { ... }`)
    constructor() {
        this.cabeza = null; // Equivalente a `head` en Java
        this.cola = null;   // Equivalente a `tail` en Java
    }

    /**
     * Añade un nuevo elemento al final de la lista.
     * En Java: `public void agregar(Object dato)`
     */
    agregar(dato) {
        // En Java: `Nodo nuevoNodo = new Nodo(dato);`
        const nuevoNodo = new Nodo(dato);

        if (!this.cabeza) {
            // Si la lista está vacía
            this.cabeza = nuevoNodo;
            this.cola = nuevoNodo;
            // Magia circular: el nodo se apunta a sí mismo
            nuevoNodo.siguiente = this.cabeza;
        } else {
            // Si ya existen elementos, lo añadimos después del último
            this.cola.siguiente = nuevoNodo;
            this.cola = nuevoNodo; // Actualizamos la "cola" para que sea el nuevo nodo
            
            // Para mantener la lista circular, el último apunta OBLIGATORIAMENTE al primero
            this.cola.siguiente = this.cabeza;
        }
    }

    /**
     * Imprime los elementos de la lista.
     * En Java: Iteraríamos con un `while` o `do-while`, imprimiendo con `System.out.println()`.
     */
    imprimir() {
        if (!this.cabeza) {
            console.log("La lista circular está vacía.");
            return;
        }

        let actual = this.cabeza;
        // En Java usaríamos `StringBuilder` para armar la salida o imprimiríamos directamente.
        let resultado = "";

        // Un bucle `do-while` es perfecto aquí para asegurarnos de que el primer nodo se procese
        // antes de verificar la condición `actual !== this.cabeza`.
        do {
            resultado += actual.dato + " -> ";
            actual = actual.siguiente;
        } while (actual !== this.cabeza); // Detenemos cuando hemos dado la vuelta completa

        // Añadimos una marca visual para que quede claro que es circular
        console.log(resultado + "(vuelve a la cabeza: " + this.cabeza.dato + ")");
    }
}

// === EJEMPLO DE USO ===
// En Java, esto iría típicamente dentro del método `public static void main(String[] args)`

console.log("--- Iniciando Prueba de Lista Circular ---");
const miLista = new ListaCircular();

miLista.agregar(10);
miLista.agregar(20);
miLista.agregar(30);

miLista.imprimir(); // Salida esperada: 10 -> 20 -> 30 -> (vuelve a la cabeza: 10)
