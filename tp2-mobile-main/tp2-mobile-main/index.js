/* ================================
   EXERCISE 1: var / let / const
================================ */

var x = 5;
let y = 10;
const z = 15;

x = 20;  // OK — 'var' can be reassigned
y = 30;  // OK — 'let' can also be reassigned
z = 40;  // Error — 'const' variables cannot be reassigned


/* ================================
   EXERCISE 2: Scope (var vs let)
================================ */

function testScope() {
  if (true) {
    var a = "var is visible everywhere inside the function";
    let b = "let is visible only inside this block";
  }
  console.log(a); //  Works: 'a' is function-scoped
  console.log(b); //  ReferenceError: 'b' is block-scoped
}

testScope();


/* ================================
   EXERCISE 3: Classic vs Arrow Functions
================================ */

function sayHello(name) { 
  return `Bonjour ${name}`; 
} 

const sayHelloArrow = (name) => `Bonjour ${name}`;

console.log(sayHello("ILYAS"));

//  Arrow functions are shorter and more concise.
// They do not have their own 'this' or 'arguments' context.


/* ================================
   EXERCISE 4: The 'this' keyword
================================ */

const person = {
  name: "Sara",
  sayHello: function () {
    console.log("Bonjour " + this.name);
  },
  sayHelloArrow: () => {
    console.log("Bonjour " + this.name);
  },
};

person.sayHello();      // Bonjour Sara
person.sayHelloArrow(); // Bonjour undefined

// In 'sayHello', 'this' refers to the 'person' object.
// In 'sayHelloArrow', arrow functions do not bind 'this',
// so it inherits from the global scope (undefined here).


/* ================================
   EXERCISE 5: Array manipulation
================================ */

const fruits = ["pomme", "banane", "orange"];
fruits.push("kiwi");  // Adds "kiwi" to the end
fruits.pop();         // Removes the last element ("kiwi")
console.log(fruits);  // ["pomme", "banane", "orange"]


/* ================================
   EXERCISE 6: map, filter, reduce
================================ */

const nums = [1, 2, 3, 4, 5];

// Multiply each number by 2
console.log(nums.map(n => n * 2)); // [2, 4, 6, 8, 10]

// Keep only even numbers
console.log(nums.filter(n => n % 2 === 0)); // [2, 4]

// Calculate the total sum
console.log(nums.reduce((sum, n) => sum + n, 0)); // 15


/* ================================
   EXERCISE 7: find, some, every
================================ */

console.log(nums.find(n => n > 3));  // 4 → first number greater than 3
console.log(nums.some(n => n < 0));  // false → no negative numbers
console.log(nums.every(n => n > 0)); // true → all numbers are positive


/* ================================
   EXERCISE 8: Object Destructuring
================================ */

const user = { id: 1, name: "Ali", city: "Rabat" };

// Destructuring properties
const { name, city } = user;
console.log(`${name} lives in ${city}`); // Ali lives in Rabat

// Rename and get remaining properties
const { name: fullName, ...rest } = user;
console.log(fullName); // Ali
console.log(rest);     // { id: 1, city: "Rabat" }

// { name, city } → extracts values directly from the object.
// { name: fullName } → renames the property.
// ...rest → gathers the remaining properties.


/* ================================
   EXERCISE 9: Simple Promise
================================ */

const p = new Promise((resolve) => {
  setTimeout(() => resolve("Operation completed!"), 2000);
});

p.then(result => console.log(result)); // Displays after 2 seconds

// A Promise represents an asynchronous operation.
// resolve() → success
// reject() → failure
// .then() runs when the Promise is resolved.


/* ================================
   EXERCISE 10: async / await
================================ */

async function getUsers() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    console.log(data);
  } catch (e) {
    console.error("Error:", e.message);
  }
}

getUsers();

// async → allows the use of 'await' inside a function.
// await → pauses execution until the Promise resolves.
// try/catch → handles potential network errors.


/* ================================
   EXERCISE 11: Template Literals
================================ */

const name = "Nadia";
const hour = new Date().getHours();
console.log(`Bonjour ${name}, it is currently ${hour}h.`);


/* ================================
   EXERCISE 12: Spread / Rest Operators
================================ */

const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4];  // Spread operator
console.log(arr2); // [1, 2, 3, 4]

function sum(...numbers) {      // Rest parameter
  return numbers.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3, 4)); // 10

// Spread (...) expands arrays or objects.
// Rest (...) collects multiple arguments into an array.


/* ================================
   EXERCISE 13: Optional Chaining & Nullish Coalescing
================================ */

const settings = { theme: null };
console.log(settings.theme ?? "light"); // "light" because theme is null

const user2 = { profile: { email: "x@y.com" } };
console.log(user2.profile?.email); // x@y.com
console.log(user2.address?.city);  // undefined

// ?. → checks if a property exists before accessing it.
// ?? → provides a default value when the left side is null or undefined.


/* ================================
   PROJECT: Product Management
================================ */

const produits = [
  { nom: "Lait", prix: 10, expireLe: "2025-12-01" },
  { nom: "Yaourt", prix: 5, expireLe: "2024-01-01" },
  { nom: "Jus", prix: 8, expireLe: "2026-02-15" },
];

const aujourdHui = new Date();

// 1. Filter valid (non-expired) products
const valides = produits.filter(p => new Date(p.expireLe) > aujourdHui);

// 2. Calculate the total price
const total = valides.reduce((s, p) => s + p.prix, 0);

// 3. Display results
console.log("Valid products:", valides);
console.log("Total:", total, "DH");

// filter() → keeps only products that are not expired.
// reduce() → sums up the product prices.
// The combination demonstrates the power of modern JavaScript (ES6).
