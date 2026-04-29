// API stands for Application Programming Interface.
// A Web API is an application programming interface for the Web.
// A Browser API can extend the functionality of a web browser.
// A Server API can extend the functionality of a web server.

const URL = "https://dummyjson.com/products";



( async() => {
	let response = await fetch(URL);             //GET method 
	// console.log(response);                        //response is an object
	let data = await response.json();
	console.log(data);
})();                             //IIFE

fetch(URL).then((response)=>{
	return response.json();
}).then((data)=>{
	console.log(data);
})