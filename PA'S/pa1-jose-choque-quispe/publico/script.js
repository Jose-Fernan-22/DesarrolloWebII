// Online Typescript Editor for free
// Write, Edit and Run your Typescript code using TS Online Compiler
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var FiguraGeometrica = /** @class */ (function () {
    function FiguraGeometrica(nombre) {
        this.nombre = nombre;
    }
    FiguraGeometrica.prototype.obtenerNombre = function () {
        return "\nCreando ".concat(this.nombre, "...\n        Nombre de la figura: ").concat(this.nombre);
    };
    return FiguraGeometrica;
}());
//Clase Rectangulo
var Rectangulo = /** @class */ (function (_super) {
    __extends(Rectangulo, _super);
    function Rectangulo(nombre, base, altura) {
        var _this = _super.call(this, nombre) || this;
        _this.base = base;
        _this.altura = altura;
        return _this;
    }
    Rectangulo.prototype.calcularArea = function () {
        return this.base * this.altura;
    };
    Rectangulo.prototype.obtenerDescripcion = function () {
        return "Descripcion del Rectangulo: ".concat(this.nombre, " - Base: ").concat(this.base, ", Altura: ").concat(this.altura);
    };
    return Rectangulo;
}(FiguraGeometrica));
//Clase Circulo
var Circulo = /** @class */ (function (_super) {
    __extends(Circulo, _super);
    function Circulo(nombre, radio) {
        var _this = _super.call(this, nombre) || this;
        _this.radio = radio;
        return _this;
    }
    Circulo.prototype.calcularArea = function () {
        return Math.PI * this.radio * this.radio;
    };
    Circulo.prototype.obtenerDiametro = function () {
        return 2 * this.radio;
    };
    return Circulo;
}(FiguraGeometrica));
// Instancias del Rectangulo
var figura1 = new Rectangulo("Rectangulo 1", 5, 4);
console.log(figura1.obtenerNombre());
console.log("Area del rectangulo: ".concat(figura1.calcularArea()));
console.log(figura1.obtenerDescripcion());
var figura2 = new Rectangulo("Rectangulo 2", 6, 5);
console.log(figura2.obtenerNombre());
console.log("Area del rectangulo: ".concat(figura2.calcularArea()));
console.log(figura2.obtenerDescripcion());
console.log("----------------------------------");
// Instancias del circulo
var circulo1 = new Circulo('Circulo 1', 5);
console.log(circulo1.obtenerNombre());
console.log("Area del circulo: ".concat(circulo1.calcularArea()));
console.log("Diametro del circulo:".concat(circulo1.obtenerDiametro()));
var circulo2 = new Circulo('Circulo 2', 10);
console.log(circulo2.obtenerNombre());
console.log("Area del circulo: ".concat(circulo2.calcularArea()));
console.log("Diametro del circulo:".concat(circulo2.obtenerDiametro()));
