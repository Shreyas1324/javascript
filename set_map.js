// A JavaScript Set is a collection of unique values,Each value can only occur once in a Set,The values can be of any type, primitive values or objects.
// Passing an array to new Set()
// Create an empty set and use add() to add 

let arr = [1,2,45,5,63,34];
let set1 = new Set(arr);               //OR let set = new Set([1,2,45,5,63,34]);
// console.log(set);
// console.log((typeof set));              //Sets are Objects
// console.log(set instanceof Set );        //instanceof Set returns true:

let set2 = new Set();
set2.add("a");
set2.add("b");
set2.add("c");
set2.add("d");
set2.add("d");            //If you add equal elements, only the first will be saved:
// console.log(set2);

// for(let i of set1)           //You can list all Set elements (values) with a for..of loop:
// 	{
// 		console.log(i);
// 	}


// console.log(set1.has(39));              //The has() method returns true if a specified value exists in a set.


// set1.forEach(element => {              //The forEach() method invokes a function for each Set element:
// 	console.log(element);
// });


// let set1copy = set1.values();
// console.log(set1copy);          //The values() method returns an Iterator object with the values in a Set:
// let set1copy1 = set1.keys();          //A Set has no keys, so keys() returns the same as values().
// console.log(set1copy1);

//   //The entries() method is supposed to return a [key,value] pair from an object.
// let set1copy2 = set1.entries();                  //A Set has no keys, so the entries() method returns [value,value].
// console.log(set1copy2);


// let arr1 = [1,2,3,4,5,6,"k"];
// let string="string";
// console.log(...set1,...set2);                   //spread to join morethan one set
// console.log(...set1,...arr1,...string);                //spread (...) join set,array,string all together

 




    /*          Map         */
// A Map holds key-value pairs where the keys can be any datatype.
// Passing an Array to new Map()
// Create a Map and use Map.set()

const fruits = new Map([
  ["apples", 500],
  ["bananas", 300],
  ["oranges", 200]
]);

// console.log(typeof fruits);               //map is an object
// console.log(fruits instanceof Map);       //instanceof Map returns true

// fruits.set("apples",200)              ////The set() method can also be used to change existing Map values:
// fruits.set("greps",20);              //The set() method can also be used to add key & values:
// console.log(fruits);

// console.log(fruits.get('apples'));         //The get() method gets the value of a key in a Map:

// console.log(fruits.size);             //The size property returns the number of elements in a map:

// fruits.delete("greps");                  //The delete() method removes a map element:
// console.log(fruits);

// fruits.clear();            //The clear() method removes all the elements from a map:
// console.log(fruits);

// console.log(fruits.has("apples"));               //The has() method returns true if a key exists in a map:
// console.log(fruits.has("greps"));


// fruits.forEach(element => {                  //The forEach() method invokes a callback for each key/value pair in a map:
//   console.log(element);
// });


// console.log(fruits.entries());
// console.log(fruits.keys());
// console.log(fruits.values());                    //You can use the values() method to sum the values in a map:



const apples = {name: 'Apples'};                        //Being able to use objects as keys is an important Map feature.
const bananas = {name: 'Bananas'};
const oranges = {name: 'Oranges'};
const fruits1 = new Map();
fruits1.set(apples, 500);
fruits1.set(bananas, 300);
fruits1.set(oranges, 200);
// console.log(fruits1);

let a = "3";
let b = + a;
console.log(typeof a);
console.log(typeof b);