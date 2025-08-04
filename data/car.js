class Car {
  #brand;
  #model;
  speed = 0;
  isTrunkOpen = false;
  constructor(carDetails) {
    this.#brand = carDetails.brand;
    this.#model = carDetails.model;
  }
  displayInfo() {
    console.log(`${this.#brand} ${this.#model}, Speed: ${this.speed}, Trunk Open: ${this.isTrunkOpen}`);
  }
  go() {
    if(!this.isTrunkOpen) {
      this.speed += 5;
      if(this.speed > 200) {
        this.speed = 200;
      }
      console.log(`speed : ${this.speed} kmph`);
    }
  }
  brake() {
    this.speed -= 5;
    if(this.speed < 0) {
      this.speed = 0;
      console.log("speed can't be less than 0 kmph");
    }
    console.log(`speed : ${this.speed} kmph`);
  }
  openTrunk() {
    if(this.speed === 0) {
      this.isTrunkOpen = true;
      console.log('trunk is open');
    }
  }
  closeTrunk() {
    this.isTrunkOpen = false;
    console.log('trunk is close');
  }
}

const obj1 = new Car({
  brand: 'Toyota',
  model: 'Corolla'
});
const obj2 = new Car({
  brand: 'Tesla',
  model: 'Model 3'
});
console.log(obj1);
console.log(obj2);
obj1.openTrunk();
obj1.go();
obj1.closeTrunk();
obj1.go();
obj1.go();
obj1.go();
obj1.brake();
obj2.openTrunk();
obj2.go();
obj2.go();
obj2.closeTrunk();
obj2.go();
obj2.go();
obj2.brake();
obj1.displayInfo();
obj2.displayInfo();

class RaceCar extends Car{
  accleration;
  constructor(carDetails) {
    super(carDetails);
    this.accleration = carDetails.accleration;
  }
  go() {
    if(!this.isTrunkOpen) {
      this.speed += this.accleration;
      if(this.speed > 300) {
        this.speed = 300;
      }
      console.log(`speed : ${this.speed} kmph`);
    }
  }
  openTrunk() {
    
  }
  closeTrunk() {
    
  }
}
const obj3 = new RaceCar({
  brand: 'McLaren',
  model: 'F1',
  accleration: 20
});
obj3.go();
obj3.go();
obj3.displayInfo();