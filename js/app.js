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

// rng exercise

let randomNumbers =[];
let y0=0;
let y1=0;
let y2=0;
let y3=0;
let y4=0;
let y5=0;
let y6=0;
let y7=0;
let y8=0;
let y9=0;
let y10=0;
let ysum=0;

// Tilldelar Arrayen
for(let i = 1; i <= 10000; i++) {
  x= Math.floor(Math.random() * 11)
  randomNumbers.push(x);
}
// Räknar antalet av talen 0 till 9
for(let i = 0; i <= 10000; i++) {  y=randomNumbers[i];
  if(y === 1 ) {
    y1 = y1 + 1;
  }
  else if(y === 2 ) {
    y2=y2+1;
  }
  else if(y === 3) {
    y3=y3+1;
  }
  else if(y === 4) {
    y4=y4+1;
  }
  else if(y === 5) {
    y5=y5+1;
  }
  else if(y === 6) {
    y6=y6+1;
  }
  else if(y === 7) {
    y7=y7+1;
  }
  else if(y === 8) {
    y8=y8+1;
  }
  else if(y === 9) {
    y9=y9+1;
  }
  else if(y === 10) {
    y10=y10+1;
  }
  else if(y === 0) {
    y0=y0+1;
  }
}
ysum=y0+y1+y2+y3+y4+y5+y6+y7+y8+y9+y10;

console.log( "I rolled 0 a total of " , y0 , " times.");
console.log( "I rolled 1 a total of " , y1 , " times.");
console.log( "I rolled 2 a total of " , y2 , " times.");
console.log( "I rolled 3 a total of " , y3 , " times.");
console.log( "I rolled 4 a total of " , y4 , " times.");
console.log( "I rolled 5 a total of " , y5 , " times.");
console.log( "I rolled 6 a total of " , y6 , " times.");
console.log( "I rolled 7 a total of " , y7 , " times.");
console.log( "I rolled 8 a total of " , y8 , " times.");
console.log( "I rolled 9 a total of " , y9 , " times.");
console.log( "I rolled 10 a total of " , y10 , " times.");
console.log("Antal rolled " , ysum, " times");
