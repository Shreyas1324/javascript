/**************************************************Loop task**************************************************/
let p = "";
let n = 5;
////pattern task1
// for (let i = 1; i <= n; i++)
// 	{
// 	for (let j = 0; j <= i; j++)
// 		{
// 				p += "*";
// 		}
// 		p += "\n";
// 	}

//// pattern task2
// for (let i = 1; i <= n; i++)
// 	{
// 	for (let j = n; j >= i; j--)
// 		{
// 				p += "*";
// 		}
// 		p += "\n";
// 	}

////pattern task3
// for(let i = n; i >= 1; i--)
// {
//     for(let space = 1; space <= n-i; space++)
//     {p += " ";};

//     for(let j=1;j<=i;j++)
//     {
//         p += "*";
//     }
//     p += "\n";
// }

////pattern task4
// for(let i = 1; i <= n; i++)
// 	{

// 			for(let space = 1; space <= n-i; space++)
// 			{p += " ";};

// 			for(let j=1;j<=i;j++)
// 			{
// 					p += "*";
// 			}
// 			p += "\n";
// 	}

// console.log(p);

////pattern task5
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

/**************************************************String task**************************************************/
//String task1
// let string = "Shreyas Suthar";
// let string1 = "aeiouAEIOU";
// for (let i = 0; i < string.length; i++)
// 	{
// 		if(string1.includes(string[i]))
// 			{
// 				console.log(string[i]);
// 			}
//   }

// let o = string.replaceAll(/[aeiou]/gi,"");
// console.log(o);

//String task2
// let p ="shreyas";                                     //reverse string
// let mypalin = p.split("").reverse().join("");
// console.log(mypalin);

//String task2                                            //reverse string
// let string = "shreyas";
// function reverseStringRecursion(str) {
//     if (str === '') {
//         return '';
//     } else {
//         console.log(str.substr(1) + str.charAt(0));
//         // console.log(reverseStringRecursion(str.substr(1)) + str.charAt(0));

//         return reverseStringRecursion(str.substr(1)) + str.charAt(0);
//     }
// }
// console.log("Reversed String (Recursion):", reverseStringRecursion(string));

/**************************************************Object task**************************************************/
//object task1
// let arr1 = [{ id: 1, name: "rohit" }, { id: 2, name: "virat" }, { id: 3, name: "rahul" }]
// let arr2 = [{ id: 3 }, { id: 1, city: "ahm" }]

// for (let i of arr1) {
//   for (let j of arr2) {
//     if (i.id == j.id) {
//       j.name = i.name;
//     }
//   }
// }
// console.log(arr2);

/**************************************************Array task**************************************************/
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

////Array task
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

////Array task
// const cars = [																				//Sorting Object Arrays
//   {type:"Volvo", year:2016},
//   {type:"Saab", year:2001},
//   {type:"BMW", year:2010}
// ];
// cars.sort(function(a, b){return a.year-b.year});
// console.log(cars);

//Array task
//let arr2 = [80,20,30,40,60,70,50,10,90];
// let len = arr2.length;
// for(let i=0;i<len;i++)               								 //reverse
// 	{
// 		// console.log(i);
// 		// console.log(arr2.pop());
// 		arr20.push(arr2.pop());
// 		// console.log("arr2" +arr2);
// 	}
// 	console.log(arr20);

////Sort Array without using inbuilt functions
// let arr = [1,100000,50000,20,200,300];
// for(let i=0;i<arr.length-1;i++)
// {
//    for(let j=0;j<arr.length-i-1;j++)
//    {
//        if(arr[j]>arr[j+1])
//        {
//             let temp = arr[j];
//             arr[j]=arr[j+1];
//             arr[j+1]=temp;
//        }
//    }
// }
// console.log(arr);

//remove 0s from array without using any loop , map & filter
let a = [0, 1, 2, 0, 3, 0, 9, 8, 70, 78, 0, 45, 0, 345];

function abc(i) {
  const index = i.indexOf(0);
  // console.log(index)
  if (index === -1) {
    return i;
  }
  i.splice(index, 1);
  return abc(i);
}

ab = abc(a);
console.log(ab);
