// array
let favoriteColors = ["red", "green", "blue", "black", "pink", "purple"];
let favoriteNumbers = [0, 8, 13, 24, 42, 89, 152]
let settings = [true, false, true, false, true, true]

// reading from an array
console.log(favoriteColors[2]); // array index 2
console.log(favoriteNumbers[3]); // array index 3
console.log(settings[1]); // array index 1

// modifying an array
console.log(favoriteColors[4]);
favoriteColors[4] = "White"; // assign array index 4 to "white"
console.log(favoriteColors[4]);

// reading the length of an array
console.log(favoriteColors.length);
console.log(favoriteNumbers.length);
// note: last index number is .length -1

// reading all items in the array
// more control
console.log("all colors for loop");
for (let i = 0; i < favoriteColors.length; i++) {
  console.log(favoriteColors[i]);
}

// less control
console.log("all colors foreach loop");
favoriteColors.forEach(color => {
  console.log(color)
})

console.log("all colors traditional loop");
for (let color of favoriteColors) {
  console.log(color)
}

// every other color
console.log("every other color for loop");
for (let i = 0; i < favoriteColors.length; i+= 2) {
  console.log(favoriteColors[i]);
}

// rng exercise start
const rolls = 10000;
let randomNumberCount = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]; // Index 0 to 10

console.log("I will roll " + rolls + " numbers between 0 and 10:")
for (let i = 1; i <= rolls; i++) {
  randomNumberCount[getRandomNumber()]++;
}

for (let i = 0; i < randomNumberCount.length; i++) {
  console.log("I rolled " + i + " a total of " + randomNumberCount[i] + " times.");
}

function getRandomNumber() {
  return Math.floor(Math.random() * 11); // Output: 0 to 10
}

// Objects

let personDetails = {
  firstName: "John",
  lastName: "Doe",
  idNumber: 123456789,
  phoneNumber: 1234567890,
  email: "John.Doe@outlook.com",
  isAlive: true,
  itemsOnDesk: ["glass of water", "phone", "kindle"]
}
console.log(personDetails.firstName);
personDetails.itemsOnDesk.push("pack of gum");
console.log(personDetails.itemsOnDesk);

// API
// method 1
async function getCatFact(){
  let response = await fetch("https://catfact.ninja/fact");
  let data = await response.json();
  console.log(data.fact);
  console.log(data.length);
}
getCatFact();
// method 2
await fetch("https://catfact.ninja/fact/")
.then(res => res.json())
.then(data => console.log(data.fact));

// post request

