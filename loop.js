// let str = "hello";
const arr = [1,2,3,4,9,8,7,6];
// arr[1]=33;
// const obj = {fname:"John", lname:"Doe", age:25};

// for(let j in obj)
// 	{
// 		console.log(obj[j]);
// 	}


// for(let i of arr)         //
// 	{
// 		console.log(i);
// 	}

// 	const d = new Date('2025');
// 	console.log(d);

// let day = parseInt(prompt("Enter the day"))
// let dayName;
// switch (day) {
//     case 1:
//         dayName = "Monday";
//         break;
//     case 2:
//         dayName = "Tuesday";
//         break;
//     case 3:
//         dayName = "Wednesday";
//         break;
//     case 4:
//         dayName = "Thursday";
//         break;
//     case 5:
//         dayName = "Friday";
//         break;
//     case 6:
//         dayName = "Saturday";
//         break;
//     case 7:
//         dayName = "Sunday";
//         break;
//     default:
//         dayName = "Invalid day";
// }

// console.log(dayName); 

// let i = 3;
// while(i<10)
// 	{
// 			console.log("hello");
// 			i++;
// 	}

// do{
// 	console.log("hello");
// 	i++;
// }while(i==5)

// let n = 20;
// let p = "";
// let count = 0;
// for(let i=1;i<=n;i++)
// 	{
// 		for(j=1;j<=i;j++)
// 			{
// 				// count += 1;
// 				if(i==1 || j==1 || j==n || i==n || i==j)
// 				{
// 					p += " * ";
// 				// console.log("*");
// 				}
// 				else
// 				{
// 					p += '   ';
// 				}
// 			}
// 			p += "\n";
// 	}
// 	console.log(p);



// let array = [1,6,5,4,7,8];                          //perform on each element
// array.forEach(element => {
// 	console.log(element*element);
// });

// for(let i = 0;i<=100;i++)                         //practice problem
// 	{
// 		if(i%3==0 && i%5==0)
// 			{
// 				console.log("fizzBuzz");
// 			}
// 			else if(i%5==0)
// 				{
// 					console.log("buzz");
// 				}
// 				else if(i%3==0)
// 					{
						
// 						console.log("fizz");
// 			}
// 			else{
// 				console.log(i);
// 			}
// 	}


// arr.forEach(element => {
    // console.log(element);
// });


//pattern
let p ="";
let n = 5;
for(let i=n;i>=1;i--)
{
    for(let space=1;space<=n-i;space++)
    {p += " ";};
    
    for(let j=1;j<=i;j++)
    {
        p += "*";
    }
    p += "\n";
}
console.log(p);