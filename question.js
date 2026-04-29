// /*********************************************Find the Largest Number in an Array*********************************************/
// // Input: [1, 3, 9, 2] , Output: 9
// const arr = [1, 3, 9, 2];
// let max = arr[0];
// arr.map((i) => {
//   if (i > max) {
//     max = i;
//   }
// });
// console.log(max);

// /*********************************************remove 0s from array without using any loop , map & filter*********************************************/
// let ar = [0, 1, 2, 0, 3, 0, 9, 8, 70, 78, 0, 45, 0, 345];

// function abc(i) {
//   const index = i.indexOf(0);
//   if (index === -1) {
//     return i;
//   }
//   i.splice(index, 1);
//   return abc(i);
// }
// console.log(abc(ar));

// /*********************************************Sort Array without using inbuilt functions*********************************************/
// let arr1 = [1, 100000, 50000, 20, 200, 300];
// for (let i = 0; i < arr1.length - 1; i++) {
//   for (let j = 0; j < arr1.length - i - 1; j++) {
//     if (arr1[j] > arr1[j + 1]) {
//       let temp = arr1[j];
//       arr1[j] = arr1[j + 1];
//       arr1[j + 1] = temp;
//     }
//   }
// }
// console.log(arr1);

// /*********************************************reverse array*********************************************/
// let arr2 = [80, 20, 30, 40, 60, 70, 50, 10, 90];
// let reverseArr = [];
// let len = arr2.length;
// for (let i = 0; i < len; i++) {
//   reverseArr.push(arr2.pop());
// }
// console.log(reverseArr);

// /*********************************************Sorting Object Arrays*********************************************/
// const cars = [
//   { type: "Volvo", year: 2016 },
//   { type: "Saab", year: 2001 },
//   { type: "BMW", year: 2010 },
// ];
// cars.sort(function (a, b) {
//   return a.year - b.year;
// });
// console.log(cars);

/*********************************************(Recursion)reverse array without using methods*********************************************/
let arr3 = [1, 2, 3, 4, 5, 6];
let reverseArray = (arr) => {
  let start = 0;
  let end = arr.length - 1;

  while (start < end) {
    let temp = arr[start];
    arr[start] = arr[end];
    arr[end] = temp;

    start++;
    end--;
  }

  return arr;
};
console.log(reverseArray(arr3));

/**************(Recursion)reverse array**************/
console.log(arr3.reverse());

// /**************************************************Find maximum repeated number in the given array**************************************************/
// let a = [1, 2, 2, 2, 2, 2, 3, 3, 3, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 4];
// const maxxx = a.sort(
//   (x, y) => a.filter((v) => v === y).length - a.filter((v) => v === x).length
// )[0];
// console.log(maxxx);

// /**************************************************Object task**************************************************/
// let arr11 = [
//   { id: 1, name: "rohit" },
//   { id: 2, name: "virat" },
//   { id: 3, name: "rahul" },
// ];
// let arr22 = [{ id: 3 }, { id: 1, city: "ahm" }];
// for (let i of arr11) {
//   for (let j of arr22) {
//     if (i.id == j.id) {
//       j.name = i.name;
//     }
//   }
// }
// console.log(arr22);

// /**************************************************Remove aeiouAEIOU from string**************************************************/
// let str = "Shreyas Suthar";
// let str1 = "aeiouAEIOU";
// for (let i = 0; i < str.length; i++) {
//   if (str1.includes(str[i])) {
//   }
// }
// let o = str.replaceAll(/[aeiou]/gi, "");
// console.log(o);

// /**************************************************(Recursion)reverse string**************************************************/
// let p = "shreyas";
// let mypalin = p.split("").reverse().join("");
// console.log(mypalin);

// /**************************************************(Recursion)reverse string**************************************************/
// let string = "shreyas";
// function reverseStringRecursion(str) {
//   if (str === "") {
//     return "";
//   } else {
//     return reverseStringRecursion(str.substr(1)) + str.charAt(0);
//   }
// }
// console.log("Reversed String (Recursion):", reverseStringRecursion(string));

const array1234 = [1, 2, 3, 4];

for (let i = 0; i < array1234.length; i++) {
    let count = 0;

    for (let j = 0; j < array1234.length; j++) {
        if (array1234[j] > array1234[i]) {
            count++;
        }
    }

    // 4th largest → 3 numbers are larger than it
    if (count === 3) {
        console.log("4th largest number is:", array1234[i]);
    }
}