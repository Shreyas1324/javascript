/*                     Classes              */ 
// JavaScript Classes are templates for JavaScript Objects.
// A JavaScript class is not an object.

class student{                     //Use the keyword class to create a class.
	constructor(id,name)                /// The constructor method is a special method , It has to have the exact name "constructor"
	{
			this.id=id;
			this.name=name;
	}
}
// console.log(student);
// console.log(typeof student);          //Function

let obj1 = new student(102,"rohit");                        //When you have a class, you can use the class to create objects:
let obj2 = new student(103,"dhavan");                          // uses the Car class to create two Car objects.

// console.log(obj1);
// The constructor method is a special method:
// It has to have the exact name "constructor"
// It is executed automatically when a new object is created
// It is used to initialize object properties
// If you do not define a constructor method, JavaScript will add an empty constructor method.



// Class methods are created with the same syntax as object methods. ==> class ClassName {
																																			  		// constructor() { ... }
																																			  		// method_1() { ... }
																																			  		// method_2() { ... }
																																			  		// method_3() { ... }
																																						// }


class Car {																									////Class method "age" returns the Car age
  constructor(name, year) {
    this.name = name;
    this.year = year;
  }
  age() {
    const date = new Date();
    return date.getFullYear() - this.year;
  }
}
const myCar = new Car("Ford", 2014);
// console.log(myCar);
// console.log(myCar.age());																					




class Car1 {                                               //You can send parameters to Class methods
  constructor(name, year) {
    this.name = name;
    this.year = year;
  }
  age(x) {
    return x - this.year;
  }
}
const date = new Date();
let year = date.getFullYear();
const myCar1 = new Car1("Ford", 2014);
console.log(myCar1);
console.log(myCar1.age(2023));											//myCar1.age(year)





/*					      		JavaScript Modules					     		  */
// JavaScript modules allow you to break up your code into separate files.
// This makes it easier to maintain a code-base.
// Modules are imported from external files with the import statement.
// Modules also rely on type="module" in the <script> tag.




