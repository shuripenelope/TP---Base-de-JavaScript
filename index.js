console.log("=== TP JAVASCRIPT MODERNE ===\n");

// Import des modules
import message, { PI, carre, double } from "./mathUtils.js";

message();
console.log("PI =", PI);
console.log("Carré de 5 =", carre(5));
console.log("Double de 8 =", double(8));
console.log("");

// === VARIABLES ET PORTÉE ===
console.log("=== VARIABLES ET PORTÉE ===");

// Exercice 1
console.log("\n--- Exercice 1 ---");
var x = 5;
let y = 10;
const z = 15;

console.log("Avant réassignation:");
console.log("x =", x, "| y =", y, "| z =", z);

// Réassignation
x = 50; // ✅ var peut être réassigné
y = 100; // ✅ let peut être réassigné
// z = 150; // ❌ Erreur: const ne peut pas être réassigné

console.log("Après réassignation:");
console.log("x =", x, "| y =", y, "| z =", z);
console.log("const z ne peut pas être réassigné - cela génère une erreur");

// Exercice 2
console.log("\n--- Exercice 2 ---");
function testScope() {
  if (true) {
    var a = "var visible partout";
    let b = "let visible ici seulement";
    console.log("Dans le bloc - b =", b); // ✅ b est accessible
  }
  console.log("Hors du bloc - a =", a); // ✅ a est accessible (hoisting)
  // console.log(b); // ❌ Erreur: b n'est pas accessible hors du bloc
}
testScope();
console.log("var a: portée fonction | let b: portée bloc");

// === FONCTIONS ===
console.log("\n=== FONCTIONS ===");

// Exercice 3
console.log("\n--- Exercice 3 ---");
function sayHello(name) {
  return `Bonjour ${name}`;
}

const sayHelloArrow = (name) => `Bonjour ${name}`;

console.log(sayHello("Marie")); // Fonction classique
console.log(sayHelloArrow("Pierre")); // Fonction fléchée

// Exercice 4
console.log("\n--- Exercice 4 ---");
const person = {
  name: "Sara",
  sayHello: function () {
    console.log("Bonjour " + this.name);
  },
  sayHelloArrow: () => {
    console.log("Bonjour " + this.name);
  },
};

person.sayHello();
//person.sayHelloArrow();

console.log("Les fonctions fléchées n'ont pas leur propre 'this'");

// === TABLEAUX ===
console.log("\n=== TABLEAUX ===");

// Exercice 5
const fruits = ["pomme", "banane", "orange"];
fruits.push("kiwi");
fruits.pop();
console.log(fruits);
console.log("Accès au 1er fruit:", fruits[0]);

// Exercice 6
console.log("\n--- Exercice 6 ---");
const nums = [1, 2, 3, 4, 5];

// Multiplie chaque nombre par 2
console.log(nums.map(n => n * 2));

// Garde seulement les nombres pairs
console.log(nums.filter(n => n % 2 === 0));

// Calcule la somme totale
console.log(nums.reduce((sum, n) => sum + n, 0));


// Exercice 7
console.log("\n--- Exercice 7 ---");
console.log("find(n => n > 3):", nums.find(n => n > 3));
console.log("some(n => n < 0):", nums.some(n => n < 0));
console.log("every(n => n > 0):", nums.every(n => n > 0));

// === OBJETS ET DÉSTRUCTURATION ===
console.log("\n=== OBJETS ET DÉSTRUCTURATION ===");

// Exercice 8
console.log("\n--- Exercice 8 ---");
const user = { id: 1, name: "Ali", city: "Rabat" };

// Déstructuration
const { name, city } = user;
console.log(`${name} habite à ${city}`);

// Renommage
const { name: fullName, ...rest } = user;
console.log(fullName);
console.log(rest);


// Exercice 9
console.log("\n--- Exercice 9 - Promesses ---");
const p = new Promise((resolve) => {
  setTimeout(() => resolve("Opération terminée !"), 2000);
});

p.then(result => console.log(result));


// Exercice 10
console.log("\n--- Exercice 10 - async/await ---");
async function getUsers() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();
    console.log(data);
  } catch (e) {
    console.error("Erreur :", e.message);
  }
}

getUsers();


// === FONCTIONS AVANCÉES ===
console.log("\n=== FONCTIONS AVANCÉES ===");

// Exercice 11
console.log("\n--- Exercice 11 - Template literals ---");
const userName = "Nadia";
const hour = new Date().getHours();
console.log(`Bonjour ${userName}, il est ${hour}h`);

// Exercice 12
console.log("\n--- Exercice 12 - Spread/Rest ---");
const arr1 = [1, 2];
const arr2 = [...arr1, 3, 4];
console.log(arr2);

function sum(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3, 4));

// Exercice 13
console.log("\n--- Exercice 13 - Optional chaining et Nullish coalescing ---");
const settings = { theme: null };
console.log("settings.theme ?? 'light' =", settings.theme ?? "light");

const user2 = {
  profile: {
    email: "x@y.com",
    address: null
  }
};
console.log("user2.profile?.email =", user2.profile?.email);
console.log("user2.profile?.address?.city =", user2.profile?.address?.city);
console.log("user2.contact?.phone ?? 'Non renseigné' =", user2.contact?.phone ?? "Non renseigné");
console.log("user2.address?.city =", user2.address?.city);  // undefined


