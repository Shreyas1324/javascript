// JSON is a format for storing and transporting data.
// A common use of JSON is to read data from a web server, and display the data in a web page.
// JSON is often used when data is sent from a server to a web page.
// JSON stands for JavaScript Object Notation
// JSON is a lightweight data interchange format
// JSON is language independent *
// JSON is "self-describing" and easy to understand

// {
// 	"employees";[                             			    //JSON Example
// 		{"firstName":"John", "lastName":"Doe"},
// 		{"firstName":"Anna", "lastName":"Smith"},
// 		{"firstName":"Peter", "lastName":"Jones"}
// 	]
// }

// "employees";[                                            //array form
  // {"firstName":"John", "lastName":"Doe"},
  // {"firstName":"Anna", "lastName":"Smith"},
  // {"firstName":"Peter", "lastName":"Jones"}
// ]
// console.log(typeof b);
// JSON Syntax Rules
// Data is in name/value pairs
// JSON data is written as name/value pairs, just like JavaScript object properties.
// Data is separated by commas
// Curly braces hold objects
// Square brackets hold arrays

 
let text = '{ "employees" : [' +                                        //JavaScript string containing JSON syntax
'{ "firstName":"John" , "lastName":"Doe" },' +
'{ "firstName":"Anna" , "lastName":"Smith" },' +
'{ "firstName":"Peter" , "lastName":"Jones" } ]}';

const obj = JSON.parse(text);														//use the JavaScript built-in function JSON.parse() to convert the string into a JavaScript object:
console.log(obj);


console.log(JSON.stringify({ x: 5, y: 6 }));          // js to JSON 