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
