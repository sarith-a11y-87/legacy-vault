"use strict";

/*
new comment
*/ 
// alert('Hello')
// alert('World')

// [1,2].forEach(alert);

// ['hello', 'world'].forEach(alert);

// alert('hello')[1,2].forEach(alert)

// Variables

// let message;
// message = 'hello';
// alert(message)

/*
var is older version and it has some issue when we move into large codebase
 1. “var” has no block scope: Variables, declared with var, are either function-scoped or global-scoped. They are visible through blocks.
        if (true) {
          var test = true; // use "var" instead of "let"
        }
        
        alert(test); // true, the variable lives after if
        
        As var ignores code blocks, we’ve got a global variable test.
        
        If we used let test instead of var test, then the variable would only be visible inside if:
        
        if (true) {
          let test = true; // use "let"
        }
        
        alert(test); // ReferenceError: test is not defined

 2. “var” tolerates redeclarations:  If we declare the same variable with let twice in the same scope, that’s an error:
        let user;
        let user; // SyntaxError: 'user' has already been declared
        
        With var, we can redeclare a variable any number of times. If we use var with an already-declared variable, it’s just ignored:
        
        var user = "Pete";
        
        var user = "John"; // this "var" does nothing (already declared) ...it doesn't trigger an error
        
        alert(user); // John

 3. “var” variables can be declared below their use: var declarations are processed when the function starts (or script starts for globals).
     In other words, var variables are defined from the beginning of the function, no matter where the definition is (assuming that the definition is not in the nested function).   
     So this code:
        function sayHi() {
          phrase = "Hello";
        
          alert(phrase);
        
          var phrase;
        }
        sayHi();

*/

// Constant
// const x = 10;
// alert(x)

// Uppercase constant
// const COLOR_RED = "#f00"
// const COLOR_GREEN = "#0f0"
// const COLOR_BLUE = "#00f"
// const COLOR_ORANGE = "#ffa500"

// let color = COLOR_ORANGE;
// alert(color)

// let x = 'test';
// x = 123;
// console.log(x)
// console.log(9007199254740991 + 1)
// let bigInt = 1234567890987654321n;
// console.log(bigInt)


// let name = "SARITH"
// let sentence = `My name is ${name}`;
// console.log(sentence)

// alert(`Hello, ${name}!`)

// name = true;
// console.log(name)

// let isGreater = 4 > 1;
// alert(isGreater);

// let age = null;
// alert(age);


// typeOf
//  typeof undefined; 

// Prompt
// let result = prompt("Enter your name: ");
// alert(`My name is ${result}`)

//confirm
// let isBoss = confirm('Are you the boss?');
// alert(`Is the boss: ${isBoss}`)


// Type Conversions
// let x = true;
// console.log(x);
// x = String(x);
// console.log(x);

// let y = "123";
// console.log(y)
// y = Number(y);
// console.log(y);

// console.log(Boolean("hello"));
// console.log(Boolean(" "));
// console.log(Boolean());


// Basic Operators
// let x = 1, y = 3;
// console.log(x + y);

// console.log("1"+2+2);
// console.log("2" ** "2");
// console.log("3" / 2);
// console.log(2 ** 2);
// console.log(2 ** (1/2));
// console.log(2 % 2);
// console.log(3 - 1);

// let s = "hello" + " string";
// console.log(s);

// let apple = "2";
// let orange = "3";
// console.log(apple + orange);
// console.log(+(apple) + +(orange));

// let x = 4;
// x++
// console.log(x)

// let y = 6;
// ++y
// console.log(y)



// let hello = 22;
// hello--
// console.log(hello)
// --hello
// console.log(hello)


// Comparisons
// console.log(2 > 1);
// console.log(2 == 1)
// console.log(2 < 1)
// console.log("2" > "1")
// console.log("w" > "a")
// console.log("Hello">"hell")
// console.log("2" > "a")
// console.log(null === undefined)
// console.log(null == undefined)


//Conditional branching: if, ?
// let year = prompt("Enter the year: ", '');
// if(year == 2026) console.log("You are in the correct year!");

// let year01 = prompt("Enter the year: ", '');
// let condition = (year01 == 2026)
// if(condition) console.log("You are in the correct year!");

// Note: A number 0, an empty string "", null, undefined, and NaN all become false. Because of that they are called “falsy” values.
// let year = prompt("Enter the year: ", '');
// if(year > 2026){
//     console.log("You are in the future!");  
// } else if (year < 2026) {
//     console.log("You are in the past!");
// } else {
//     console.log("You are in the present!");
// }

// let year = prompt("Enter the year: ", '');
// let result = (year > 2026) ? "You are in the future!" : 
//              (year < 2026) ? "You are in the past!" : 
//              "You are in the present!";
// console.log(result);

// Logical Operators
// if ( 1 || 2 ) console.log("At least one of them is true");
// if ( "hello" && "world" ) console.log("Both are true");
// let x = 10;
// if (x == 10 || x == 20) console.log("x is either 10 or 20");
// if (x == 10 && x == 20) console.log("x is either 10 or 20");

// Don’t replace if with || or &&: Sometimes, people use the AND && operator as a “shorter way to write if”.
// let x = 1;
// (x > 2) && alert( 'Greater than zero!' );

// A double NOT !! is sometimes used for converting a value to boolean type:
// alert( !!"non-empty string" );
// alert( !!null );

//Nullish coaleshing operator
// let user = "John";
// alert(user ?? "Anonymous");

// let firstName = null;
// let lastName = null;
// let nickName = "Supercoder";

// // shows the first truthy value:
// alert(firstName || lastName || nickName || "Anonymous"); 

// let x = null;
// let y = null;

// let z = (x ?? 100) * (y ?? 10);
// alert(z)

//Loop
// let x = 0;
// while(x <= 10){
//     console.log(x);
//     x++;
// }

// let x = 1;
// while(x<=10) console.log(x++);
// let x = 1;
// do{
// console.log(x);
// x++;
// }while(x <= 10)

// for(let x = 1; x <= 10; x++){
//     console.log(x);
// }

//Switch case
// let a = 2 + 2;

// switch (a){
//     case 3:
//         alert("a is 3");
//         break;
//     case 4:
//         alert("a is 4");
//         break;
//     case 5:
//         alert("a is 5");
//         break;
//     default:
//         alert("a is not 3, 4, or 5");
// }

// Function
// function message01(){
//     alert("Hello, World!");
// }

// function message02(from, to){
//     console.log(from, to);
// }

// message01();
// message02('Alice', 'Bob');

// function showMessage(from , text="none"){
//     console.log(from + " says: " + text);
// }

// showMessage(Anna, undefined);


//Funtion Expression
// function sayHi01(){ // ---> Function declaration
//     alert("Hello, World!");
// }

// let sayHi02 = function(){ // ---> Function Expression
//     alert("Hello, World!");
// };

// let fun = sayHi02;

//Callback function
// function mainFunction(z, x, y){
//     if(confirm(z)) x()
//         else y();
// }

// function question(){
//     alert("Do you want to continue?");
// }

// function showCancel(){
//     console.log("Operation cancelled.");
// }

// function showOk(){
//     console.log("Operation completed successfully.");
// }

// mainFunction("Do you want to continue?", showOk, showCancel);

// sayHi("John"); // Hello, John

// function sayHi(name) {
//   alert( `Hello, ${name}` );
// }

// sayHi("John"); // error!

// let sayHi = function(name) {  // (*) no magic any more
//   alert( `Hello, ${name}` );
// };

//Arrow Functions, the basic
// let func = (a, b) => a + b;
// alert( func(1, 2) );

// let func = (a, b) => { // ---> MultiArrow Function
//     return a + b
// };

// console.log(func(1, 2));


// practice task
// Q1
// function classifyAsset(value){
//     if(value >= 30000000){
//         return "Ultra";
//     } else if(value >= 1000000){
//         return "High";
//     } else {
//         return "Standard";
//     }
// }

// let result = prompt("Enter the asset value:");
// console.log(classifyAsset(Number(result)));

//Q2
// const values = [500000, null, 1200000, undefined, 75000];

// let total = 0;

// for (let i = 0; i < values.length; i ++) {
//     if (values[i] !== null && values[i] !== undefined) {
//         total += values[i];
//     }
// }

// console.log(total);

//Q3
// console.log(0 || "default"); // ---> default
// console.log(0 ?? "default"); // ---> 0
// console.log("" == 0); // ---> true
// console.log(null == undefined); // ---> true
// console.log(null === undefined); // ---> false
// console.log(typeof null); // ---> Object