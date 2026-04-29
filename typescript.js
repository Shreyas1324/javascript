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
/*   Type Inference   */ // Automatically determine and assign types to variables,expressions and function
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
var arr = [1, 2, 3, 9, 7, 8];
console.log(arr);
// arr.push(60);console.log(arr);
// arr.pop();console.log(arr);
// arr.unshift(10);console.log(arr);
// arr.shift();console.log(arr);
arr.copyWithin(0, 4);
console.log(arr);
// console.log((arr.every((x)=>x<4)));
// console.log(arr.fill(13,3));
// console.log(arr.findIndex((x)=>x>2));
// console.log(arr.find((x)=>x>2));
// console.log(arr.includes(2));
// console.log(arr.sort());
// console.log(arr.reduce((x,y)=>x+y));
// console.log(arr);
// let sum = arr.reduce((a: number,b: number): number => {return a+b;})/arr.length;            //average of an array
// console.log(sum);
