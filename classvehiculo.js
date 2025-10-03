class Vehiculo{
    constructor(marca,modelo,año){
        this.marca=marca;
        this.modelo=modelo;
	this.año=año;
    }
    mostrarinfo(){
        console.log(`Vehículo Marca: ${this.marca} , Modelo: ${this.modelo}, Año: ${this.año}`);
    }
}
class Auto extends Vehiculo{
    constructor(marca,modelo,año,puertas){
        super(marca,modelo,año);
        this.puertas=puertas;
    }
    mostrarinfo(){
        console.log(`Vehículo Marca: ${this.marca} , Modelo: ${this.modelo}, Año: ${this.año}, Cantidad de Puertas: ${this.puertas}`);
    }
}
class Moto extends Vehiculo{
    constructor(marca,modelo,año,cilindrada){
	super(marca,modelo,año);
	this.cilindrada=cilindrada
	}
}