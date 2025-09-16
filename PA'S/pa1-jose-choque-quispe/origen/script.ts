// Online Typescript Editor for free
// Write, Edit and Run your Typescript code using TS Online Compiler

class FiguraGeometrica {
    nombre:string ;
    
    constructor (nombre:string){
        this.nombre = nombre;
    }
    obtenerNombre(){
        return `\nCreando ${this.nombre}...
        Nombre de la figura: ${this.nombre}`;
    }
    
}
//Clase Rectangulo
class Rectangulo extends FiguraGeometrica {
    private base : number ;
    private altura: number;
    
    public constructor(nombre:string, base:number, altura:number) {
        super(nombre);
        this.base = base;
        this.altura = altura;
    }
    
    calcularArea():number {
        return this.base * this.altura;
    }
    
    obtenerDescripcion(){
        return `Descripcion del Rectangulo: ${this.nombre} - Base: ${this.base}, Altura: ${this.altura}`;
    }
}
//Clase Circulo
class Circulo extends FiguraGeometrica {
    private radio: number;
    constructor(nombre:string, radio:number) {
        super(nombre);
        this.radio = radio;
    }    
    calcularArea(){
        return Math.PI * this.radio * this.radio;
    }
    obtenerDiametro() {
        return 2 * this.radio;
    }

}
// Instancias del Rectangulo
let figura1 = new Rectangulo("Rectangulo 1",5,4);
console.log(figura1.obtenerNombre());
console.log(`Area del rectangulo: ${figura1.calcularArea()}`);
console.log(figura1.obtenerDescripcion());

let figura2 = new Rectangulo("Rectangulo 2",6,5);
console.log(figura2.obtenerNombre());
console.log(`Area del rectangulo: ${figura2.calcularArea()}`);
console.log(figura2.obtenerDescripcion());

console.log("----------------------------------");

// Instancias del circulo
let circulo1 = new Circulo('Circulo 1',5);
console.log(circulo1.obtenerNombre());
console.log(`Area del circulo: ${circulo1.calcularArea()}`);
console.log(`Diametro del circulo:${circulo1.obtenerDiametro()}`);

let circulo2 = new Circulo('Circulo 2',10);
console.log(circulo2.obtenerNombre());
console.log(`Area del circulo: ${circulo2.calcularArea()}`);
console.log(`Diametro del circulo:${circulo2.obtenerDiametro()}`);
