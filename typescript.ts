//run by ts-node typescript.ts
// TypeScript is JavaScript with added syntax for types.              
// TypeScript is a syntactic superset of JavaScript which adds static typing.
// This basically means that TypeScript adds syntax on top of JavaScript, allowing developers to add types.

// When creating a variable, there are two main ways TypeScript assigns a type:
// Explicit  -> let firstName: string = "Dylan";
// Implicit  -> let firstName = "Dylan";

// let str: any = "Hello";
// // str = true;       //show error but execute
// // str = 55;         //show error but execute
// console.log(str);

// never effectively throws an error whenever it is defined.
// let x: never = true; // Error: Type 'boolean' is not assignable to type 'never'.

// let sum = (a:number,b:number):number =>{return a+b;};           //define type
// let r = sum(2,3);                                         //it gives error if we pass another type value
// console.log(typeof r);
// r.toString();
// console.log(typeof r);
// let n: number= NaN;          //valid

// /* Any type */          //use in dynamic data input , TypeScript has special types that may not refer to any specific type of data.
// let a: any = 7;
// a = "Hi";                    //no Error
// console.log(a);

// /* Unknown type */          //unknown is best used when you don't know the type of data being typed. To add a type later, you'll need to cast it.
// let b:unknown;
// b= true;
// b= 9;
// console.log(b);
// if(typeof(b) === "number"){console.log(`${b} is number`);}else if(typeof(b) === "string"){console.log(`${b} is string`);};


/*   Type Inference   */            // Automatically determine and assign types to variables,expressions and function
// let a = "Hello Welcome";


/*				  Functions				  */
// let a = (name: string , id: number): string => {return `Welcome , ${name} and your id is ${id}`};
// console.log(a("rohit",45));
// let a1 = (name: string , id: number = 45): string => {return `Welcome , ${name} and your id is ${id}`};  //Default Parameter
// console.log(a1("rohit",45));
// let a2 = (name: string , id?: number): string => {return `Welcome , ${name}`};       //Optional Parameter
// console.log(a2("rohit"));


// let isPalindrome = (p: string) => {                       //Palindrome function
// 	let mypalin = p.split("").reverse().join("");
// 	return mypalin === p ;
// }
// console.log(isPalindrome("12321"));



/*				Array in Typescript				*/
// let arr1: number[] =new Array(1,2,3,9,7,8);     //Array constructor
let arr: number[] = [1,2,3,9,7,8];
// console.log(arr);
// console.log(arr.at(1));
// console.log(Array.isArray(arr));
// let a = arr.push(60);
// console.log(a);                                       //gives the length of array after the operation
// arr.pop();console.log(arr);
// arr.unshift(10);console.log(arr);
// arr.shift();console.log(arr);
// arr.copyWithin(0,4);console.log(arr);
// console.log((arr.every((x)=>x<40)));
// console.log(arr.fill(13,3));                    //fill all 13 after the 3rd index
// console.log(arr.findIndex((x)=>x>2));
// console.log(arr.find((x)=>x>2));
// console.log(arr.includes(2));
// console.log(arr.sort());
// console.log(arr.reduce((x,y)=>x+y));
// console.log(arr);

/* 				Map , Filter & Reduce in array 			*/
// let map: number[] = arr.map((a: number)=>a*a);
// console.log(map);

// let str: string[] = arr.map((a: number)=>a.toString());        //convert in string array
// console.log(str);

// let filter: number[] = arr.filter((a: number)=>a>5);
// console.log(filter);

// let reduce = arr.reduce((a: number,b: number): number => a+b)/arr.length;            //average of an array
// console.log(reduce);

// let names: string[] = ["Rohit","Virat","Shikhar","Hardik"];
// let newNames = names.filter((a: string) => a.startsWith("H"))
// console.log(newNames);


/*       Loop in Typescript 		 */
// for (let i: number = 0; i < arr.length; i++){console.log(arr[i]);}

// for(let i of arr){console.log(i);}        											//gives value

// for (const i in arr){console.log(arr[i]);}            			    //gives index 
// arr.forEach((i: number) => {console.log(i);});									//gives value



/*   			Object in Typescript			 */
// let person: {firstname: string;lastname: string;age : number;address:{city:string;country:string}} = {            //defining types of all properties
// 	firstname : "Rohit",
// 	lastname : "Sharma",
// 	age : 45,
// 	address : {
// 		city : "Mumbai",
// 		country : "India"
// 						}};
// console.log(person.address.country);
// person.address.country = "Nepal";                    //only update in string not in other type
// console.log(person.address.country);


// Type Aliases  in Typescript              //TypeScript allows types to be defined separately from the variables that use them.
// Aliases and Interfaces allows types to be easily shared between different variables/objects.
type Person = {
	firstname:string;
	lastname: string;
	middlename?:string;
	age:number;
	address:{city:string;country:string}
}
let person:Person = {                      //use all defined types in different objects
		firstname : "Rohit",
		lastname : "Sharma",
		age : 45,
		address : {
		city : "Mumbai",
		country : "India"
						}
					};
// console.log(person);

// ((person:Person) => {console.log(person.age);})(person);       //directly pass object with aliase in function argument

//Interface in Typescript                     //Interfaces can extend each other's definition.
interface Rectangle {        //Extending an interface means you are creating a new interface with the same properties as the original, plus something new.
  height: number,
  width: number
}
interface ColoredRectangle extends Rectangle {
  color: string
}
const coloredRectangle: ColoredRectangle = {
  height: 20,
  width: 10,
  color: "red"
};
console.log(coloredRectangle);


// type a = number[];                   //Aliases in array
// let a:a = [1,2];
// console.log(a);


