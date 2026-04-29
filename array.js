let arr1 = [[2,22],3,4,6,7,5,1,59,64];					//An array is a special variable, which can hold more than one value:
let arr2 = [80,20,30,40,60,70,50,10,"90"];

// let a = [1,2,3];       
// let b = [1,2,3];
// let c = b;
// console.log(a===b);												//different reference gives false
// console.log(b===c);												//same reference gives true

// console.log(arr1.length);
// arr1.length = 17;											//if you want to update the existing arr length
// console.log(arr1);

// arr1.pop();
// console.log(arr1);
// arr1.push(9);
// console.log(arr1);
// arr1.shift();
// console.log(arr1);
// arr1.unshift(2);
// console.log(arr1);

// let arr3 = arr1.flat();                //give the 1d array
// console.log(arr3);
// let arr4 = arr1.flatMap(x => x*x)        //with condition
// console.log(arr4);

// console.log(arr2.join(""));
// console.log(typeof(arr2.join("")));

// console.log(arr1.at(0));
// console.log(arr1[0]);

// let arr6 = arr1.toString()
// console.log(typeof(arr6),arr6,arr6.charAt(1));

// delete arr1[0];   //Not change in Array length
// console.log(arr1);
// console.log(arr1.length);

// let arr7 = arr1.concat(arr2);             //concat one or more array
// console.log(arr7);
// console.log(...arr1,...arr2);						//spread (The ... operator expands an iterable (like an array) into more elements)

/*****************Rest Operator***************/
// let toArray = (...args) => {return args};      //use spread operator and only gives one argument
// console.log(toArray(1,2,3,4,5,6,7,8));         // you pass multiple parameters using spread operator


// arr1.copyWithin(2,0,3);     //Copy to index 2, the elements from index 0 to 2:
// console.log(arr1);

// arr1.splice(0,0,63);			//The splice() method can be used to add new items to an array,splice() only return the removed element.
// console.log(arr1);				//The first parameter defines the position where new elements should be added (spliced in).The second parameter (0) defines how many elements should be removed.
                                    // The rest of the parameters (63) define the new elements to be added.


// let arr8 = arr1.toSpliced(0,1,62);   //return new array,don't change in existing array
// console.log(arr8);

// console.log(arr1.slice(3));   //Slice out a part of an array starting from array element 1
// console.log(arr1.slice(3,5));   //The method then selects elements from the start argument, and up to (but not including) the end argument.


// const months = ["January", "February", "Mar", "April"];          //the Array with() method as a safe way to update elements in an array without altering the original array.
// const myMonths = months.with(2, "june");
// console.log(myMonths);

// const fruits = ["Banana", "Orange", "Apple", "Mango"];              //Create an Array Iterator, and then iterate over the key/value pairs:
// const f = fruits.entries();										// if you use keys insted of entries it gives only key value(index of array elements)	
// for (let x of f) {
// 	x += "x";
//   console.log(x);
// }


// const numbers = [45, 4, 9, 16, 25];														//The every() method checks if all array values pass a test.
// let myFunction = (i) => {
//   return i > 18;
// }
// let every = numbers.every(myFunction);
// console.log(every);
														
// let some = numbers.some(myFun);														//The some() method checks if some array values pass a test.
// function myFun(j) {
//   return j > 18;
// }
// console.log(some);


// const fruits = ["Apple", "Orange", "Apple", "Mango","Apple"];
// console.log(fruits.lastIndexOf("Apple") );
// console.log(fruits.indexOf("Apple"));                   //gives the index
// console.log(fruits.lastIndexOf("Apple"));              //gives last index
// console.log(fruits.includes("Apple"));							  	//gives true or false

// let arr12 = arr1.find(fun);                           //The find() method returns the value of the first array element that passes a test function.
// function fun(value, index, array) {
//   return value > 18;
// }
// console.log(arr12);

// let arr13 = arr1.findIndex(fun)													//The findIndex() method returns the index of the first array element that passes a test function.
// function fun(value, index, array) {
//   return value > 18;
// }
// console.log(arr13);


// let arr14 = arr1.findLast(fun)													//The findLast() method that will start from the end of an array and return the value of the first element that satisfies a condition.
// function fun(value, index, array) {
//   return value > 18;
// }
// console.log(arr14);

// let arr15 = arr1.findLastIndex(fun)													//The findLastIndex() method finds the index of the last element that satisfies a condition.
// function fun(value, index, array) {
//   return value > 18;
// }
// console.log(arr15);



// console.log(arr1.sort());				//The sort() method sorts an array alphabetically:
// console.log(arr1.reverse());   //descending order

// let arr9 = arr1.toSorted();											//create a new array
// console.log(arr1);
// let arr10 = arr9.toReversed();
// console.log(arr10);

// let arr15=[5,3,6,17,10,4];
// arr15.sort(function(a, b){ console.log(a,b); return a-b});			//The sort() method sorts an array numericaly using compare function.
// console.log(arr15.sort((a,b) => a-b));



// const cars = [																				//Sorting Object Arrays
//   {type:"Volvo", year:2016},
//   {type:"Saab", year:2001},
//   {type:"BMW", year:2010}
// ];
// cars.sort(function(a, b){return a.year-b.year});
// console.log(cars);



// let str = "Hello"																//The Array.from() method returns an Array object from any object with a length property or any iterable object.
// let array = Array.from(str);
// console.log(typeof(array),array,str.split(""));


// let sum = arr2.reduce(fn);											//The reduce() method runs a function on each array element to produce (reduce it to) a single value
// function fn(x,y){														//The reduce() method works from left-to-right in the array.Ane reduceRight() from right-to left.
// 	return x + y;
// }
//let sum = arr2.reduce((x,y)=>x+y);
// console.log(sum);

// let over = arr2.filter(myFunction);											//The filter() method creates a new array with array elements that pass a test.
// function myFunction(x) {
//   return x > 18;
// }
// let over = arr2.filter((x)=>x>18);
// console.log(over);


// let num = arr2.map(myFun);																			//The map() method creates a new array by performing a function on each array element.
// function myFun(x, index, array) {																//The map() method does not execute the function for array elements without values.
//   return x **2;																									//The map() method does not change the original array.
// }
// let num = arr2.map((x)=>x**2);
// console.log(num);


// let b = arr2.forEach(fun1);
// function fun1(x){
// 	// console.log(x);	
// 	console.log( x *= x);
// }
// console.log(b);

//  arr2.forEach((x) =>{													//The forEach() method calls a function (a callback function) once for each array element.
// 	let a = x**2;
// 	console.log(a);
//  });


 
// let max = 0;
// for(let i = 0;i<=arr2.length;i++)
// 	{
// 		if(arr2[i]>max)
// 			{
// 				max = arr2[i];
// 			}
// 	}
// console.log(max);


// let arr20=[];
// //// console.log(arr2.length);
// //// while(arr2.length)
// //// 	{
// //// 		arr20.push(arr2.pop());
// //// 	}
// //// console.log(arr2);
// //// console.log(arr20);
// // console.log(arr2.length);
// let len = arr2.length;
// for(let i=0;i<len;i++)                //reverse
// 	{
// 		// console.log(i);
// 		// console.log(arr2.pop());
// 		arr20.push(arr2.pop());
// 		// console.log("arr2" +arr2);
// 	}
// 	console.log(arr20);


//reverse array without using methods
// let arr = [1, 2, 3, 4, 5,6];
// let reverseArray = (arr) => {
// 	let start = 0;
// 	let end = arr.length - 1;
	
// 	while (start < end) {
// 			let temp = arr[start];
// 			arr[start] = arr[end];
// 			arr[end] = temp;
	
// 			start++;
// 			end--;
// 	}
	
// 	return arr;
// }
// console.log(reverseArray(arr));

// let a=[2,"a",4,"b"];
// let b = a.join("");
// console.log(b);
// let c = "";
// for (const i of a) {
// 	c += i;
// }
// console.log(c);

// //Array task
// let a = [1,2,2,2,2,2,3,3,3,4,4,4,5,5,5,5,5,5,5,4];
// let b = [];
// for (let i = 0; i < a.length; i++)
// 	{
// 			if(b[a[i]] && b[a[i]]>=1)
// 				{
// 					b[a[i]] += 1;				
// 				}
// 				else
// 				{
// 					b[a[i]] = 1;
// 				}
// 	}
// console.log(b);
// let d;
// let max = 0;
// for(let z in b)
// 	{
// 		if (max < b[z]) 
// 			{
// 			  max = b[z];
// 				d = z;

// 			}
// 	}
// console.log(`The number ${d} is maximum repeated number in the given array by ${max} times`);


// let array = [1,2,3,4,5,6,7,8];
// console.log(array.push(90));            //gives the array length after the operation
// let ads = array.unshift(10);            //gives the array length after the operation
// console.log(ads);
// // console.log(array.pop());							 //gives removed value					
// // console.log(array.shift());            //gives removed value
// console.log(array);                    //gives the array after all operation

//Rest Operator
let toArray = (...args) => {return args};      //use spread operator and only gives one argument
// console.log(toArray(1,2,3,4,5,6,7,8));         // you pass multiple parameters using spread operator