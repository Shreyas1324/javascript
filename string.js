// Strings are for storing text
// Strings are written with quotes

let str = " Hello Hello welcome ";
let y = new String("John");    //strings can also be defined as objects with the keyword new:


// let str1 = `welcome`;            //Templates are strings enclosed in backticks (`This is a template string`).,Templates allow single and double quotes inside a string
// let firstName = `John`;
// let lastName = `Doe`;
// console.log(`Hello and ${str1} ${firstName}, ${lastName}!`);             //Template Strings allow variables in strings:


// console.log(str.length);										//To find the length of a string, use the built-in length property:

// console.log(str.toUpperCase());
// console.log('str'.toUpperCase());

// console.log(str.toLowerCase());

// console.log(str.at(3));												////The at() method returns the character at a specified index (position) in a string
// console.log(str.charAt(3));                   //The charAt() method returns the character at a specified index (position) in a string:
// console.log(str.charCodeAt(3));                 //The charCodeAt() method returns the code of the character at a specified index in a string:


// console.log(str.replace("o","i"));                 //replace the value
// console.log(str.replaceAll("l","i"));                  //The replaceAll() method allows you to specify a regular expression instead of a string to be replaced.
// console.log(str);

// console.log(str.trim());                                //The trim() method removes whitespace from both sides of a string:

// console.log(str.concat("welcome"));															//concat() joins two or more strings:
// console.log(...str,...y);																	//The spread operator ( ... ) is a modern JavaScript feature that expands an iterable (like a string) into individual elements. 

// console.log(str.slice(0,3));                                  //Slice out a portion of a string from position 0 to position 3
// slice(start, end)
// substring(start, end)               //also pass the negative value
// substr(start, length)
// let str92="shreyas"
// console.log(str92.slice(2,6));
// console.log(str92.substring(2,-2));              //The difference is that start and end values less than 0 are treated as 0 in substring().
// console.log(str92.substr(2,3));

console.log(str.split("")[1]);																				//A string can be converted to an array with the split() method,gives list of all element



// console.log(str.repeat(2));                                                //The repeat() method returns a string with a number of copies of a string,returns a new string,method does not change the original string.



// let num = prompt("Enter a number");
// console.log(num%5===0?"number is multiple of 5":"Not divisible");                 //Ternary Operator  

const string4 = new String("A String object");
console.log(typeof(string4));                                    //object
console.log(typeof str);																		//string



console.log(str.indexOf("l"));                         //returns the index (position) of the first occurrence of a string in a string, or it returns -1 if the string is not found:
console.log(str.search("l"));													//The search() method searches a string for a string (or a regular expression) and returns the position of the match:
console.log(str.lastIndexOf("l"));
console.log(str.startsWith(" "));											//	The startsWith() method returns true if a string begins with a specified value.
console.log(str.endsWith("i"));                        //The endsWith() method returns true if a string ends with a specified value.
console.log(str.includes("v"));                        //The includes() method returns true if a string contains a specified value.
console.log(str.match("Hello"));                          //returns an array containing the results of matching a string against a string (or a regular expression).

let st = str.matchAll("Hello");                           //returns an iterator containing the results of matching a string against a string (or a regular expression).
for(const i of st)
	{
		console.log(i);
	}
console.log(st);



//String task
let string = "Shreyas Suthar";
// let string1 = "aeiouAEIOU";
// for (let i = 0; i < string.length; i++) 
// 	{
// 		if(string1.includes(string[i]))
// 			{
// 				console.log(string[i]);
// 			}
//   }

let o = string.replaceAll(/[aeiou]/gi,"");
// console.log(o);


let p ="shreyas";                                     //reverse string
let mypalin = p.split("").reverse().join("");
// console.log(mypalin);