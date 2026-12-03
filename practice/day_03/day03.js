"use strict";
//Objects
// let user = new object(); ---> Object constructor syntax
// let user = {}; ---> Object literal syntax
// Usually, the curly braces {...} are used. That declaration is called an object literal.

// Literals and properties
// let user = {
//     name: "John",
//     age: 30
// };

// alert(user.name); // John
// alert(user.age); // 30

// user.isAdmin = true; // add new property
// console.log(user); // true

// delete user.age; // delete property
// console.log(user); // {name: "John", isAdmin: true}

//Square brackets
// user.like birds = true; // SyntaxError: Unexpected identifier

// let user = {};
// user["like birds"] = true; // multiword property name must be quoted
// console.log(user["like birds"]); // true
// console.log(user); // { 'like birds': true }
// delete user["like birds"]; // remove property
// console.log(user); // {}

// let key = "likes birds";
// user[key] = true;
// console.log(user[key]); // true

// let user = {
//     name: "John",
//     age: 30
// }

// let key = prompt("What do you want to know about the user?", "name or age");
// // access by variable
// console.log(user[key]); // John (if enter "name")

// let user = {
//     name: "John",
//     age: 30,
//     "likes birds": true // multiword property name must be quoted
// };

// let key = "name";
// cosnole.log(user[key]); // John (access by variable)

//Computing properties
// let furit = prompt("Which fruit to buy?", "apple");
// let bag = {
//     [furit]: 5, // the name of the property is taken from the variable furit
// };
// console.log(bag.apple); // 5 if fruit="apple"
// console.log(bag[furit]); // 5 (the same property accessed by the variable)

//Property existence test, "in" operator
// let user = {};
// console.log(user.noSuchProperty === undefined); // true means "no such property"
// user.name = "John";
// user.age = 30;
// user.isAdmin = true;
// console.log("age" in user); // true, user.age exists
// console.log("blabla" in user); // false, user.blabla doesn't exist
// console.log("name" in user);

// Order like an object
// let codes = {
//   "49": "Germany",
//   "41": "Switzerland",
//   "44": "Great Britain",
//   // ..,
//   "1": "USA"
// };

// for (let code in codes) {
//   alert(code); // 1, 41, 44, 49
// }

// let user = {
//   name: "John",
//   surname: "Smith"
// };
// user.age = 25; // add one more

// // non-integer properties are listed in the creation order
// for (let prop in user) {
//   console.log( prop ); // name, surname, age
//   console.log( user[prop] );
// }

// before the call
// let menu = {
//   width: 200,
//   height: 300,
//   title: "My menu"
// };

// multiplyNumeric(menu);

// // after the call
// menu = {
//   width: 400,
//   height: 600,
//   title: "My menu"
// };

// Object references and copying
// let user = { name: "John" };
// let admin = user; // copy the reference
// admin.name = "Pete"; // change by the "admin" reference
// console.log(user.name); // "Pete", changes are seen from the "user" reference

// let a = {};
// let b = a; // copy the reference
// console.log(a == b); // true, both variables reference the same object
// console.log(a === b); // true

// //Const objects can be modified
// const user = {
//   name: "John"
// };
// user.name = "Pete";
// console.log(user.name); // Pete

// Cloning and merging, Object.assign
// let user = {
//   name: "John",
//   age: 30
// };

// let clone = {}; // the new empty object

// for (let key in user) {
//   clone[key] = user[key];
// }

// console.log(clone); // { name: "John", age: 30 }

// clone.name = "Pete"; // changed the data in it
// console.log(user.name); // still John in the original object

// let user = {
//   name: "John",
//   age: 30
// };

// let clone = Object.assign({}, user);

// alert(clone.name); // John
// alert(clone.age); // 30

// Nested cloning

// let user = {
//   name: "John",
//   sizes: {
//     height: 182,
//     width: 50
//   }
// };

// console.log( user.sizes.height ); // 182

// let user = {
//   name: "John",
//   sizes: {
//     height: 182,
//     width: 50
//   }
// };

// let clone = Object.assign({}, user);

// console.log( user.sizes === clone.sizes ); // true, same object

// let user = {
//   name: "John",
//   sizes: {
//     height: 182,
//     width: 50
//   }
// };

// let clone = structuredClone(user);

// alert( user.sizes === clone.sizes ); // false, different objects

// // user and clone are totally unrelated now
// user.sizes.width = 60;    // change a property from one place
// console.log(clone); // 50, not related

// let user = {};
// // let's create a circular reference:
// // user.me references the user itself
// user.me = user;

// let clone = structuredClone(user);
// alert(clone.me === clone); // true
// console.log(user);
// console.log(clone);

// Garbage collection
// function marry(man, woman) {
//   woman.husband = man;
//   man.wife = woman;

//   return {
//     father: man,
//     mother: woman
//   }
// }

// let family = marry({
//   name: "John"
// }, {
//   name: "Ann"
// });

// console.log(family); // John

// Object method
// let user = {
//   name: "John",
//   age: 30
// }

// user.sayHi = function() {
//   console.log("Hello!");
// }

// user.sayHi();

// let user = {};
// user = {
//   sayHi: function () {
//     console.log("Hello");
//   }
// };

// console.log(user.sayHi);

// user = {
//   sayHi() {
//     console.log("Hello");
//   }
// }

// user.sayHi();

// user = {
//   name: "John",
//   age: 30,

//   sayHi(){
//     console.log(this.name);
//   }
// }

// user.sayHi();

// function sayHi(){
//   console.log(this.name); // This property undefined
// }

// sayHi();

// let user = {name: "John"};
// let admin = {name: "Admin "}

// function sayHi(){
//   console.log(this.name);
// }

// user.function = sayHi;
// admin.function = sayHi;

// console.log(user);
// console.log(admin);

// Arrow fuction have no "this"

// let user = {
//   firstname: "Adam",
//   sayHi() {
//     let arrow = () => {
//       console.log(this.firstname)
//     }
//     arrow();
//   }
// };

// user.sayHi();

// Constructor, operator "new"
// Constructor fucntion

// function user(name){
//   this.name = name;
//   this.isAdam = true;
// }

// console.log(new user("hello"));

// Omitting parentheses
// let user = new User; // <-- no parentheses
// // same as
// let user = new User();

// Method in constructor
// function User(name){
//   this.name = name;

//   this.sayHi = function (){
//     console.log("My name is"+ this.name);
//   };
// }

// let john = new User("John");
// john.sayHi();

// Optional chaining '?'
// The non-existing property problem
// let user = {}; // a user without "address" property
// alert(user.address.street); // Error!

// let user = {};
// alert(user.address ? user.address.street : undefined);

// let user = {};
// console.log(user ? user.address ? user.address.street ? user.address.street.name : undefined : undefined : undefined); // undefined

// console.log(user && user.address && user.address.street && user.address.street.name); // undefined

// console.log(user?.address?.street?.name); // undefined and no error

// console.log(user?.address); // undefined
// console.log(user?.address.street); // undefined

// let userAdmin = {
//   admin() {
//     console.log("I am admin");
//   }
// };

// let userGuest = {};

// userAdmin.admin?.(); // I am admin
// userGuest.admin?.(); // nothing (no such method)

// let key = "firstName";
// let user = {
//   firstName: "John"
// };
// let user2 = null;
// console.log(user?.[key]); // John
// console.log(user2?.[key]); // undefined

//Symbol type
// let id = Symbol();
// console.log(id); // Symbol()

// let id1 = Symbol("id");
// let id2 = Symbol("id");
// console.log(id1 == id2); // false, symbols are unique
// console.log(id1); // id, the description is available as a property
// console.log(id1.description); // id, the description is available as a property
// console.log(id1.toString()); // Symbol(id), the description is available as a property

// let user = {
//   name: "John"
// };

// let id = Symbol("id");

// user[id] = 1; // add a property with the key as a symbol

// console.log(user[id]); // 1

// user.id = "test"; // not a symbol property
// console.log(user.id); // test

// user[id] = "new value"; // change the symbol property
// console.log(user[id]); // new value

// Symbols in an object literal
// let id = Symbol("id");
// let user = {
//   name: "John",
//   age: 30,
//   [id]: 123 // not "id: 123"
// };

// for (let key in user) console.log(key);

// // Sysmbol.keyFor
// let sym = Symbol.for("name");
// let sym2 = Symbol.for("id");

// // get name by symbol
// console.log( Symbol.keyFor(sym) ); // name
// console.log( Symbol.keyFor(sym2) ); // id

// Array methods
// Splice
// let arr = ["I", "study", "JavaScript"];

// delete arr[1]; // remove "study"
// console.log(arr[1]);
// console.log(arr.length); // 3
// console.log(arr); // 3

// arr.splice(1, 1); // from index 1 remove 1 element
// console.log(arr); // "JavaScript"

// let arr = ["I", "study", "JavaScript", "right", "now"];

// arr.splice(0,3, "Let's", "dance"); // from index 0 remove 3 elements and add "Let's" and "dance"
// console.log(arr); // "Let's", "dance", "right", "now"

// let arr = [1, 2, 5];

// // from index -1 (one step from the end)
// // delete 0 elements,
// // then insert 3 and 4
// arr.splice(-1, 0, 3, 4);

// alert( arr ); // 1,2,3,4,5

// Slice
// let arr = ["t", "e", "s", "t"];

// console.log( arr.slice(1, 3) ); // e,s (copy from 1 to 3)

// console.log( arr.slice(-2) ); // s,t (copy from -2 till the end)

// concat
// let arr = [1, 2];

// // create an array from: arr and [3,4]
// console.log( arr.concat([3, 4]) ); // 1,2,3,4

// // create an array from: arr and [3,4] and [5,6]
// console.log( arr.concat([3, 4], [5, 6]) ); // 1,2,3,4,5,6

// // create an array from: arr and [3,4], then add values 5 and 6
// console.log( arr.concat([3, 4], 5, 6) ); // 1,2,3,4,5,6

// let arr = [1, 2];

// let arrayLike = {
//   0: "something",
//   length: 1
// };

// console.log( arr.concat(arrayLike) ); // 1,2,[object Object]

// Iterate: forEach
// let arr = ["Bilbo", "Gandalf", "Nazgul"];
// ["Bilbo", "Gandalf", "Nazgul"].forEach(alert);

// ["Bilbo", "Gandalf", "Nazgul"].forEach((item, index, array) => {
//   console.log(`${item} is at index ${index} in ${array}`);
// });

// searching in an array
// indexOf/lastIndexOf and includes
// The methods arr.indexOf and arr.includes have the similar syntax and do essentially the same as their string counterparts, but operate on items instead of characters:
// let arr = [1, 0, false];

// console.log( arr.indexOf(0) ); // 1
// console.log( arr.indexOf(false) ); // 2
// console.log( arr.indexOf(null) ); // -1

// console.log( arr.includes(1) ); // true

// last index of array
// let fruits = ['Apple', 'Orange', 'Apple']

// console.log( fruits.indexOf('Apple') ); // 0 (first Apple)
// console.log( fruits.lastIndexOf('Apple') ); // 2 (last Apple)

//find and findIndex/findLastIndex
// let users = [
//   {id: 1, name: "John"},
//   {id: 2, name: "Pete"},
//   {id: 3, name: "Mary"}
// ];

// let user = users.find(item => item.id == 1);

// console.log(user.name); // John

// let users = [
//   {id: 1, name: "John"},
//   {id: 2, name: "Pete"},
//   {id: 3, name: "Mary"},
//   {id: 4, name: "John"}
// ];

// // Find the index of the first John
// console.log(users.findIndex(user => user.name == 'John')); // 0

// // Find the index of the last John
// console.log(users.findLastIndex(user => user.name == 'John')); // 3

// filter
// let users = [
//   {id: 1, name: "John"},
//   {id: 2, name: "Pete"},
//   {id: 3, name: "Mary"}
// ];

// // returns array of the first two users
// let someUsers = users.filter(item => item.id < 3);

// console.log(someUsers.length); // 2

// Transform an array
// let lengths = ["Bilbo", "Gandalf", "Nazgul"].map(item => item.length);
// alert(lengths); // 5,7,6

// sort(fn)
// let arr = [ 1, 2, 15 ];

// // the method reorders the content of arr
// arr.sort();

// console.log( arr );  // 1, 15, 2

// reverse
// let arr = [1, 2, 3, 4, 5];
// arr.reverse();

// console.log( arr ); // 5,4,3,2,1

// Split and join
// let names = 'Bilbo, Gandalf, Nazgul';

// let arr = names.split(', ');

// for (let name of arr) {
//   console.log( `A message to ${name}.` ); // A message to Bilbo  (and other names)
// }

// reduce/reduceRight
// let arr = [1, 2, 3, 4, 5];
// let result = arr.reduce((sum, current) => sum + current, 0);
// console.log(result); // 15

// Array.isArray
// console.log(Array.isArray({})); // false
// console.log(Array.isArray([])); // true

// Most methods support “thisArg”
// let army = {
//   minAge: 18,
//   maxAge: 27,
//   canJoin(user) {
//     return user.age >= this.minAge && user.age < this.maxAge;
//   }
// };

// let users = [
//   {age: 16},
//   {age: 20},
//   {age: 23},
//   {age: 30}
// ];

// // find users, for who army.canJoin returns true
// let soldiers = users.filter(army.canJoin, army);

// console.log(soldiers.length); // 2
// console.log(soldiers[0].age); // 20
// console.log(soldiers[1].age); // 23