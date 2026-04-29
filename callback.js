// A callback is a function passed as an argument to another function
// This technique allows a function to call another function
// A callback function can run after another function has finished

// JavaScript functions are executed in the sequence they are called. Not in the sequence they are defined.

// Sometimes you would like to have better control over when to execute a function.
// You could call a calculator function (myCalculator), save the result, and then call another function (myDisplayer) to display the result:

// function myDisplayer(some) {
  // document.getElementById("demo").innerHTML = some;
// }

// function myCalculator(num1, num2, myCallback) {
  // let sum = num1 + num2;
  // myCallback(sum);
// }
// myCalculator(5, 5, myDisplayer);

// A callback is a function passed as an argument to another function.
// Using a callback, you could call the (myCalculator) with a callback (myCallback), and let the calculator function run the callback after the calculation is finished


// console.log(1);
// console.log(2);
// console.log(3);
// setTimeout(() => {                         //for delay
// 	console.log("hello");
// }, 2000);
// console.log(4);     //Not wait
// console.log(5);


// function getData(dataId,getNextData) {

// 	setTimeout(() => {                ////for delay  
// 		console.log("Data",dataId);
// 		if(getNextData){                      //if getNextData exists then call it
// 			getNextData();
// 		}                   
// 	}, 2000);
// }

// //Callback Hell ,Nested callback
// getData(1,() => {                           //2sec delay =>1 , after 2sec delay =>2
// 	console.log("getting data2....");
// 	getData(2,() => {
// 		console.log("getting data3....");
// 		getData(3,() => {
// 			console.log("getting data4....");
// 			getData(4);
// 		});
// 	});
// });  

//using promises
// function getData(dataId) {
//   return new Promise((resolve,reject)=>{
// 	setTimeout(() => {                  
// 		console.log("Data",dataId);
//     resolve("Success");                   
// 	}, 3000);
// });
// };

// getData(1)                                //promise chaining
//     .then((res)=>{
//         return getData(2);
//     })
//     .then((res)=>{
//       return getData(3);
//     })
//     .then((res)=>{
//       return getData(4);
//     })
//     .then((res)=>{ 
//       console.log(res);
//     });


// to solve this callback hell we use the promises
//promises are object in JS
//promises have three states (Pending,Resolved,Rejected)
// let promise = new Promise((resolve,reject) => {
// 	console.log("hello");
//   // resolve("success");      //fulfill/resolve
//   reject("error");           //rejected
// });

// function getData(dataId,getNextData) 
// {
  // return new Promise((resolve,reject) => 
    // {
    // setTimeout(() => {                ////for delay  
		// console.log("Data",dataId);
    // resolve("success");
    // reject("there is a error");       //for error
		// if(getNextData){getNextData();};                      //if getNextData exists then call it
	                  // }, 5000);
  // });
// };
// getData();



// let getPromise = () => {
//   return new Promise((resolve,reject) => {
//     setTimeout(() => {
//       console.log("Data1");
//       resolve("Success");
//       // reject("network Error");
//     }, 4000);
//   });
// };
// console.log("fetching Data1...");

// let getPromise1 = () => {
//   return new Promise((resolve,reject) => {
//     setTimeout(() => {
//       console.log("Data2");
//       resolve("Success");
//       // reject("network Error");
//     }, 4000);
//   });
// };



// getPromise().then((result) => {
//   console.log(result);
//   console.log("fetching Data2...");
  
//     getPromise1().then((result) => {   //promise chaining
//     console.log(result);
//   });
// });

// promise.catch((err) => {
  // console.log("there is a error",err);
// });



