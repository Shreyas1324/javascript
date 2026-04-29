let a = parseInt(prompt("Enter the number:"));
let b = parseInt(prompt("Enter the number:"))
let sum = a+b;
// if(isNaN(a) || isNaN(b))
// 	{
// 		throw SyntaxError("sorry this is not allowed");                     //show the error if the input is sting and it stops the execution
// 	}
// console.log(sum);

// try {
// 	console.log("sum is",sum+=x);
// } catch (error) {                                                  //it catch the error but donot stops the execution
// 	console.log("Error aa gaya");
// }


function main() {

	try {
	console.log("sum is",sum+=x);
	return true;
	} catch (error) {                                                  
	console.log("There is a error");
	return false;
	}
	finally																				     																		
	{
		console.log("files are being closed and Database connection is being closed");
	}
}
main();
