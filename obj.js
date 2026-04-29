// Comparing two JavaScript objects returns false.



let person = {
	firstName:"rohit",
	lastName:"sharma",
	age:"37",
	eyecolor:"black",
	fullName : () => {return this.firstName + " " + this.lastName;}              //this refers to the person object,this.firstName means the firstName property of person.
};
// console.log(person);
// console.log(person.firstName());
// console.log(person.age);              //You can access object properties in two ways:
// console.log(person["age"]);	

person.profession="cricketer";
person.nationality = "English";             //You can add new properties to an existing object by simply giving it a value
// console.log(person);
           
// console.log(person.fullName());           //function



// const x = person;													// Create a copy
// x.age = 10;
// console.log(person.age);                 // Change Age in both					
// console.log(x.age);


// console.log( person.firstName + " is " + person.age + " years old.");           //The syntax for accessing the property of an object is
// let x = "firstName";
// let y = "age";
// console.log( person[x] + " is " + person[y] + " years old.");


// delete person.nationality;               //The delete keyword deletes a property from an object:
// console.log(person);                    //or delete person["age"];




const myObj = {          //Nested object
  name:"John",
  age:30,
  myCars: {
    car1:"Ford",
    car2:"BMW",
    car3:"Fiat"
  }
}
// console.log(myObj.myCars.car2);
// console.log(myObj.myCars["car2"]);      //use this only

// let a = "age";
// console.log(a);
// console.log(myObj[a]);           //reason


// let p1 = "myCars";									//store in diffrent variable
// let p2 = "car2";
// console.log(myObj[p1][p2]);



// const arr = Object.values(person);          /// Create an Array of value
// console.log(arr);


// const arr1 = Object.keys(person);          /// Create an Array of keys
// console.log(arr1);

// const arr2 = Object.entries(person);          /// Create an Array of value & key both
// console.log(arr2);
// for(let [i,j] of arr2 )
// 	{
// 		console.log(i,j);
// 	}



// Stringify Object
// let myString = JSON.stringify(person);                  //JavaScript objects can be converted to a string with JSON method JSON.stringify().
// console.log(myString);																	//JSON string can be converted to a JavaScript objects with JSON method JSON.parse().





// Object Constructor Functions
// Sometimes we need to create many objects of the same type.
// To create an object type we use an object constructor function.
// It is considered good practice to name constructor functions with an upper-case first letter.


function Person1(first, last, age, eye) {
  this.firstName = first;
  this.lastName = last;
  this.age = age;
  this.eyeColor = eye;
}

// const myFather = new Person1("John", "Doe", 50, "blue");													//Now we can use new Person() to create many new Person objects
// const myMother = new Person1("Sally", "Rally", 48, "green");
// const mySister = new Person1("Anna", "Rally", 18, "green");
// const mySelf = new Person1("Johnny", "Rally", 22, "green");
// console.log(myFather);

// myFather.nationality="hindi";																																			//Adding a property to a created object
// console.log(myFather);

// console.log(myFather.hasOwnProperty("firstName"));                         //check that property is there or not

// delete person.firstName;
// console.log(person);
// Object.seal(person);                                                            //do not delete any value or key using seal but you can update
// delete person.lastName;
// console.log(person);
// person.lastName = "kohli";
// console.log(person);


Object.freeze(person);                                                            //do not update any value or key using freeze
person.lastName = "kohli";
console.log(person);
delete person.lastName;
console.log(person);

let a1 = [{id:1 , name:"rohit"} , {id:2 , name:"virat"}]
let a2 = [{id:2 , city:"london"} , {id:3,city:"amh"}]

