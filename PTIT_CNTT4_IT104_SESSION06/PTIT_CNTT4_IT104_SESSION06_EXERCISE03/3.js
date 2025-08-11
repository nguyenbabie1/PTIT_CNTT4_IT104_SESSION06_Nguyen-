"use strict";
// method 
// class Animal {
//     makeSound(): void {
//         console.log("Some generic animal sound");
//     }
// }
// class Dog extends Animal {
//     makeSound(): void {
//         console.log("Woof Woof");
//     }
// }
// const animal = new Animal();
// const dog = new Dog();
// animal.makeSound(); 
// dog.makeSound();   
// Abstract Method
class Animal {
    sleep() {
        console.log("This animal is sleeping");
    }
}
class Dog extends Animal {
    makeSound() {
        console.log("Woof Woof");
    }
}
class Cat extends Animal {
    makeSound() {
        console.log("Meow Meow");
    }
}
const dog = new Dog();
const cat = new Cat();
dog.makeSound(); // In: Woof Woof
cat.makeSound(); // In: Meow Meow
dog.sleep(); // In: This animal is sleeping
//# sourceMappingURL=3.js.map