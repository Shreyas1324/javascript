/*A closure is a function that has access to its own scope, the outer function’s variables, and global variables, even after the outer function has finished executing. 
This enables functions to “remember” their environment.*/
// Code:

const a1 = (function () {
  let count = 0;
	count += 1;
  console.log("normal fun");
  return function () { console.log("inner function " + count); }
})();
a1();
// Explanation:
// IIFE (Immediately Invoked Function Expression):

// The entire function is immediately invoked after it is defined: (function() { ... })().
// When the function is executed:
// It defines a variable count and initializes it to 0.
// It logs "normal fun" to the console.
// It then returns an anonymous function function() { console.log("inner function" + count); }, which is assigned to the variable a1.
// Closure:

// The returned function is a closure because it remembers the lexical environment in which it was created. In this case, it has access to the variable count (even though count is defined inside the IIFE).
//// Important: The returned function has access to count, even after the IIFE has finished executing.
// Assigning to a1:

// The variable a1 now holds the returned anonymous function.
// The count variable remains in scope for the returned function because of the closure. This allows the returned function to reference count whenever it is called.
// Calling a1():

// When a1() is invoked, the returned function is executed.
// The function attempts to log "inner function" followed by the value of count.
// Since count was initialized to 0 inside the IIFE, it prints "inner function0" to the console.







//call()          //With the call() method, you can write a method that can be used on different objects.
									//The call() method takes arguments separately.
// const person = {
//   fullName: function() {
//     return this.firstName + " " + this.lastName;
//   }
// }
// const person1 = {
//   firstName:"John",
//   lastName: "Doe"
// }
// const person2 = {
//   firstName:"Mary",
//   lastName: "Doe"
// }

// console.log(person.fullName.call(person1));



//apply()        //With the apply() method, you can write a method that can be used on different objects.
								 //The apply() method takes arguments as an array.
// const person = {
//   fullName: function(city, country) {
//     return this.firstName + " " + this.lastName + "," + city + "," + country;
//   }
// }

// const person1 = {
//   firstName:"John",
//   lastName: "Doe"
// }
// console.log(person.fullName.apply(person1, ["Oslo", "Norway"]));



//bind          //With the bind() method, an object can borrow a method from another object.
// const person = {
//   firstName:"John",
//   lastName: "Doe",
//   fullName: function () {
//     return this.firstName + " " + this.lastName;
//   }
// }

// const member = {
//   firstName:"Hege",
//   lastName: "Nilsen",
// }

// let fullName = person.fullName.bind(member);
// console.log(fullName());                      


