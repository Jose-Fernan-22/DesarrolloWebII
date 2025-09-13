// Creando una clase Persona
// Clase Padre
class Persona{
    // Estos datos son los parámetros para crear el objeto
    constructor(nombre,edad){
        this.nombre = nombre
        this.edad = edad
        this.pais = 'Perú'
    }
    // Crear un método
    saludar(){
        return `Hola como vamos mi nombre es: ${this.nombre}`
    }
}

// Crear otra clase, pero que herede de la clase Padre - Persona
// Clase hija que hereda de clase Padre
class Alumno extends Persona{
    constructor(nombre,edad,carrera){
        super(nombre,edad)
        this.carrera = carrera
    }
    miCarrera(){
        return `Mi nombre es: ${this.nombre} tengo: ${this.edad} años de edad y estoy en la carrera de: ${this.carrera}`
    }
}


// Crear un objeto, instanciando la clase Persona
//                  Son los argumentos o valores
let persona1 = new Persona('Axel',18)
let persona2 = new Persona('Rocio',18)
console.log(persona1);
console.log(persona2);
// console.log(document);
console.log(persona1.saludar());
console.log(persona2.saludar());

// Crear un objeto alumno - Instanciando la clase Alumno
let alumno1 = new Alumno('Briant',20,'Desarrollo de Software')
console.log(alumno1);
console.log(alumno1.miCarrera());



