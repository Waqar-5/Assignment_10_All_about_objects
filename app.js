// Assignment: #1
// created an Object named car
var car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2020
};

// Logging each property
console.log(car.brand);  // Output: Toyota
console.log(car.model);  // Output: Corolla
console.log(car.year);   // Output: 2020


console.log("********************************************");


// 1. Using Dot Notation
// Assignment#2
// car.color = "red"  // Adds a new property 'color'
// delete car.year;     // Removes the 'year' property

// console.log(car);    // Logs the updated object


// 2. Using Bracket Notation
car["year"] = "red";
delete car["year"]

// Using Object.assign() (adds property only)
// Object.assign(car, { color: "red" });

console.log("*******************************************************");

// Assignment#3
var person = {
    name: "Khan",
    age: 19,
    city: "Larkana"
}

// Accessing properties using Dot notation
console.log(person.name); // Output: Khan
console.log(person.age); // Output: 19

// Accessing properties using Bracket notation
console.log(person["name"]); // Output: Khan
console.log(person["city"]); // Output: Karachi


console.log("*************************************");

// Assignment#4
var student = {
    name: "Ali",
    marks: 90
};

// Adding a method to the objects
student.showMarks = function(){
    console.log(this.marks); // using 'this' to access marks
    // alert(this.marks);
};

// calling the method
student.showMarks()

console.log("***********************************************");


// Assignment#5
var obj = {
    name: "Khan",
    age: 18,
    address: {
        city: "Larkana",
        country: "Pakistan",
        zipCode: 77150
    }
}

console.log(obj.address.city); // Output: Larkana
console.log(obj.address.country); // Output: Pakistan



console.log("*********************************************");

// create an object name objOnLoop 
var objOnLoop = {
    name: "Meer",
    age: 25,
    city: "Hyderabad",
    education: "12th pass"
}

// apply loop in on objOnLoop
for (var key in objOnLoop){
    console.log(key, objOnLoop[key]);
}
    


console.log("***************************************");

// Assignment#7
var book = {
    name: "JavaScript Book",
    writer: "Waqar Ali",
    Pages: 200
}

console.log('writer' in book); // Outputy: true
console.log('Pages' in book); // Output: true
console.log('price' in book); // false (Not available)


console.log("************************************");
var phonesNames = {
    samsung: "Galaxy S24",
    apple: "iPhone 15",
    xiaomi: "Redmi Note 13",
    vivo: "Vivo V50 Lite",
    oppo: "Oppo A5s",
    realme: "Realme 12 Pro"
}



var count = 0;
for(var key in phonesNames){
    count++
}

console.log("Numbers of Properties: ", count); // 6

console.log("*******************************************");


// Assignment#9
var cars = {
    car1: "Toyota Corolla",
    car2: "Honda Civic",
    car3: "Suzuki Alto",
    car4: "Kia Sportage",
    car5: "Hyundai Elantra"
};

var keysArray = []  // Empty array to store keys

for (var key in cars) {
    keysArray.push(key) // Add each key to the array
}

console.log(keysArray);  // Output: ["car1", "car2", "car3", "car4", "car5"]

console.log("********************************");

// Assignment#10


var aboutCar = {
    brand: "Toyota",
    model: "Corolla",
    year: 2020
};
var newCar = {} // empty object to store copied values
for(var key in aboutCar){
    newCar[key] = aboutCar[key]  // Copy each property
}

console.log(newCar); 


console.log("**************************************************");
// part 2 # Constructor


// Assignment 1
function Person(name, age){
    // assign properties in constructor
    this.name = name
    this.age = age
}

// create object uing new key word
var person1 = new Person("Khan", 24)
var person2 = new Person("Meer", 22)

// Access properties
console.log(person1.name); // Khan
console.log(person1.age);  // 24

console.log(person2.name); // Meer
console.log(person2.age);  // 22


console.log("********************************************");
// Assignmnet 2
// Create three Person objects using new
var p1 = new Person("Majid", 20)
var p2 = new Person("Sajid", 25)
var p3 = new Person("Wajid", 26)

// Access properties
console.log(p1.name, p1.age); // Majid 20
console.log(p2.name, p2.age); // Sajid 25
console.log(p3.name, p3.age); // Wajid 26

console.log("******************************");
// Assignment 3
function Student(name, age, class1){
    this.name = name
    this.age = age
    this.class1 = class1

    // Method inside constructor 
    this.sayHi = function(){
        console.log("Hi, " + this.name);
        // or use alert("Hi, " + this.name);
        
    }

}

// create objects and call method
var p3 = new Student("Ali", 18, "12th pass")
var p4 = new Student("Sara", 16, "10th pass")

p3.sayHi() // Hi, Ali
p4.sayHi() // Hi, Sara



console.log("**************************************");

// Assignmnet 4
// Constructor with a method
function Citizen(name, age, cityName){
    this.name  = name
    this.age  = age
    this.cityName  = cityName

    // Method to show 'this' usage
    this.sayHi = function() {
        console.log("Hi, my name is " + this.name + " and I am " + this.age + " years old " + "and I live in " + this.cityName);
    }
}


// Create objects

var p5 = new Citizen("Ali", 20, "Larkana")
var p6 = new Citizen("Ahmed", 23, "Karachi")
var p7 = new Citizen("Aliza", 25, "Sukkur")

// Call the method for each object
p5.sayHi() // output: Hi, my name is Ali and I am 20 years old and I live in Larkana
p6.sayHi() // output: Hi, my name is Ahmed and I am 23 years old and I live in Karachi
p7.sayHi() // output: Hi, my name is Aliza and I am 25 years old and I live in Sukkur

console.log("******************************************");
// Assignmnet 5

function PersonDetail(name, age){
    this.name1 = name;
    this.age1 = age || 18  // Default age = 18
}

var p1 = new PersonDetail("Ali");
console.log(p1.age1); // Output: 18

console.log("***************************************");

// Assignment 6
p1.city = 'Karachi'  // Adding property after object creation
console.log(p1.city); // Output: Karachi


console.log("***********************************");
// Assignment 7

function Engine(type){
    this.type = type
}

function Car(brand, engineType){
    this.brand = brand
    this.engine = new Engine(engineType); // Constructor inside another
}

var myCar = new Car("Toyota", "V8");
// console.log(myCar.engine.type); // Output: V8


console.log("***************************************");

// Assignment 8
console.log(p1 instanceof PersonDetail); // true
console.log(myCar instanceof Person); // false


console.log("*************************************");
// Assignment 9
function Person(name) {
    this.name = name;
    return { name: "Custom" }; // Replaces 'this'
}

var p2 = new Person("Ali");
console.log(p2.name); // Output: Custom

console.log("***********************************");

// Assignmment 10
function Students(name, marks) {
    this.name = name;
    this.marks = marks;
}

var students = [
    new Students("Ali", 90),
    new Students("Sara", 85),
    new Students("Khan", 92)
];

console.log(students);

console.log("**************************************************");

//  Part 3: Prototypes

// Assignment 1
// Created Person constructor to initialize name and age
function Person(name, age){
    this.name = name,
    this.age = age
}

// Added greet method using prototype (better memory usage)
Person.prototype.greet = function(){
    alert("Hello!")
}

// Created object p1 using Person constructor
var p1 = new Person("Ali", 21)
// Displayed object in console for verification
console.log(p1);

// p1.greet(); // Shows alert: Hello!

console.log("*************************************");

// Assignment 2
// Created Person constructor
function Person(name, age) {
    this.name = name;
    this.age = age;
}

// Added greet() using prototype so it's shared by all objects
Person.prototype.greet = function () {
    console.log("Hello, " + this.name);
};

// Created two objects from Person constructor
var p1 = new Person("Ali", 21);
var p2 = new Person("Sara", 22);

// Check if both objects use the same greet function from prototype
console.log(p1.greet === p2.greet); // Output: true 


console.log("************************************");


// Assignment 3
// Created Person Constructor
function Person(name, age){
    this.name = name
    this.age = age
}

// Added shared method using prototype
Person.prototype.greet = function (){
    console.log("Hello", + this.name);
};

// Added shared property 'species' using prototype
Person.prototype.species = "Human"

// Created objects from Person constructor
var p1 = new Person("Ali", 21)
var p2 = new Person("Sher", 22)

// Accessing shared property from both objects
console.log(p1.species); // output: Human
console.log(p2.species); // output: Human

// Checking if species is shared (from prototype, not own property)
console.log(p1.hasOwnProperty('species')); // false (means it's from prototype)

console.log("*******************************************");


// Assignment 4
// Person constructor created
function Person(name, age){
    this.name = name
    this.age = age
}

// Added shared method using prototype
Person.prototype.greet = function(){
    console.log("Hello, " + this.name);
}

// Cretaed two Person objects
var p1 = new Person("Khan", 22) 
var p2 = new Person("Meer", 25) 


// Overriding greet method only for p1 (instance-level change)
p1.greet = function() {
    console.log("Hi there! I am " + this.name);
}

// Testing behavior
p1.greet(); // output: Hi there! I am Khan (overridden method)
p2.greet(); // output: Hello, Meer (original prototype method)

// Checking if both methods are same
console.log(p1.greet === p2.greet); // output: false (Because p1 has its own method)



console.log("*********************************************");

// Assignment 5
// checking property 
// var checkProperty = 'greet' in p1
// console.log(checkProperty);

// Person constructor
function Person(name, age){
    this.name = name;
    this.age = age
}

// Added prototype method
Person.prototype.greet = function(){
    console.log("Hello, " + this.name);
};

// Added shared prototype property
Person.prototype.species = "Human"

// cretaed an object
var p1 = new Person("Waqar", 19)

// Using 'in' operator to check properties (own + prototype)
console.log('name' in p1); // true (own property)
console.log('greet' in p1); // true (comes from prototype)
console.log('species' in p1); // true (shared from prototype)
console.log('city' in p1); // false (doesn't exist)


console.log("****************************************");
// Assignment 6

function Person(name, age){
    this.name = name
    this.age = age
}


// added multiple methods to prototype
Person.prototype.eat = function(){
    console.log(this.name + " is eating");
};
Person.prototype.sleep = function(){
    console.log(this.name + " is sleeping");
};
Person.prototype.work = function(){
    console.log(this.name + " is working.");
};

// created an object
var p1 = new Person("Ali", 22)

// calling all prototype methods
p1.eat(); // Ali is eating
p1.sleep(); // Ali is sleeping
p1.work(); // Ali is working

console.log("**************************************");


// Assignment 7
//  Created Car constructor
function Car(brand, model, year){
this.brand = brand;
this.model = model;
this.year = year;
}

// Added a method using 'this' to return car info
Car.prototype.getInfo = function() {
    return this.brand + " " + this.model + " (" + this.year + ")";
};

// Created objects
var car1 = new Car("Toyota", "Corolla", 2020)
var car2 = new Car("Honda", "Civic", 2022)


// Displaying info using getInfo()
console.log(car1.getInfo());  // Toyota Corolla (2020)
console.log(car2.getInfo()); // Honda Civic (2022)


console.log("**************************************************");
// Assignment 8
// Check if both objects share the same method (prototype)
console.log(car1.getInfo === car2.getInfo); // Output: true


console.log("*******************************************");

// Assignment 9
console.log(car1.constructor === Car); // true
console.log(car2.constructor === Car); // true


console.log("*************************************");

// parent constructor
function Vehicle(name){
    this.name = name
}

// Adding method to vehicle prototype
Vehicle.prototype.getName = function(){
    return "Vehicle Name: " + this.name
};

// child constructor
function Bike(name, type){
    Vehicle.call(this, name); //Inherit properties
    this.type = type;
}

// Manually copy all prototype methods from Vehicle to Bike
for (var key in Vehicle.prototype) {
    Bike.prototype[key] = Vehicle.prototype[key];
}

// Creating objects
var b1 = new Bike("Honda", "Sports");

// Test if methods are copied
console.log(b1.getName()); // Vehicle Name: Honda