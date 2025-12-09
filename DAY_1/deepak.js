let q = null;
let q1 ;
console.log(q);
console.log(q1);

let z = "apple";
switch(z){
case "banana":
   console.log("Banana");
   break;
case "apple":
    console.log("Apple");
    break;
case "grape":
    console.log("Grape");
    break;
}

let person={
    name:"deepak"
    
};

for( let key in person){
    console.log(key +":"+person[key]);
}
let person2=["Jeevan","Deepak", 24]
for(let index of person2){
    console.log(index + ": "+person2[index]);
}
age =18;
if(age>=18){
    console.log("Adult");
}else{
    console.log("Minor");
}

//arrow function
const greet = (name) => {
    return "Hello " + name;
} 
console.log(greet("Jeevan"))     

//spread operator
const number=[1,2,3];
const sq =number.map((num)=> num * num);
const moreNumbers=[4,5,6];
const allNumbers =[...number, ...moreNumbers,1,2,3,4];
    console.log(allNumbers)

const num = [1,2,3]
const [a,b,c] = num;
console.log(a,b,c)

const[first, ,third] = num;
console.log(first,third)

const [x,y,...rest] = num;
console.log(x,y)
console.log(rest)

const num1 = [1,2,3,4,5]
const num2 = num.map(num=>num*num);
console.log(num2)

const evenNum = num.filter(num=>num%2===0);
console.log(evenNum);

const sum = num.reduce((acc,curr)=>acc+curr,0);
console.log(sum);

function sum1(...numbers){
    return numbers.reduce((acc,curr)=> acc+curr,0);
}

console.log( sum1(1,2,3,4,5));

//shift and unshift
let arr =[1,2];
arr.unshift(0);
console.log(arr);
arr.shift();
console.log(arr);
//push and pop
let arr1 = [1, 2, 3, 4];

// Add arr1 to arr
arr.push(arr1);

// Print the array after push
console.log("After push:", arr);

// Remove the last element from arr
arr.pop();

// Print the array after pop
console.log("After pop:", arr);

let str = "JavaScript Programming";

// ------------------------------
// Basic string properties
// ------------------------------
console.log("Length:", str.length);

// ------------------------------
// Case change
// ------------------------------
console.log("Uppercase:", str.toUpperCase());
console.log("Lowercase:", str.toLowerCase());

// ------------------------------
// Searching
// ------------------------------
console.log("Index of 'Script':", str.indexOf("Script"));
console.log("Includes 'Java':", str.includes("Java"));

// ------------------------------
// StartsWith / EndsWith
// ------------------------------
console.log("Starts with 'Java':", str.startsWith("Java"));
console.log("Ends with 'ing':", str.endsWith("ing"));

// ------------------------------
// Trim spaces
// ------------------------------
let spaced = "   hello   ";
console.log("Trim:", spaced.trim());
console.log("Trim Start:", spaced.trimStart());
console.log("Trim End:", spaced.trimEnd());

// ------------------------------
// Replace
// ------------------------------
console.log("Replace:", str.replace("Java", "Type"));
console.log("Replace All:", "apple apple".replaceAll("apple", "banana"));

// ------------------------------
// Split
// ------------------------------
console.log("Split by space:", str.split(" "));

// =====================================================
// SUBSTRING METHODS
// =====================================================

// ----- slice(start, end) -----
console.log("slice(0, 10):", str.slice(0, 10));         // JavaScript
console.log("slice(-11):", str.slice(-11));            // Programming

// ----- substring(start, end) -----
console.log("substring(0, 10):", str.substring(0, 10)); // JavaScript

// ----- substr(start, length) (deprecated but works) -----
console.log("substr(0, 10):", str.substr(0, 10));       // JavaScript

// ------------------------------
// Extra examples
// ------------------------------
let text = "Welcome to JavaScript";

// Extract "Welcome"
console.log("slice(0, 7):", text.slice(0, 7));

// Extract "JavaScript"
console.log("slice(11):", text.slice(11));
