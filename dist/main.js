"use strict";
class Car {
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start() {
        console.log("Moteur de la voiture démarré");
    }
}
const myCar = new Car("Toyota", "Corolla", 2024);
myCar.start();
