const score = 400
console.log(score);// 400

const balance = new Number(100)
console.log(balance);// number: 100


console.log(balance.toString().length);// 3
console.log(balance.toFixed(2));// 400.00

const otherNumbre = 25.434545//123.34344 
console.log(otherNumbre.toPrecision(3));//ouput : //25.4   //123


const hundreds = 100000
console.log(hundreds.toLocaleString('en-IN'));



// ++++++++++++++++++++++++++++++ MATH  ++++++++++++++++++++++++++++++++++

console.log(Math);
console.log(Math.abs(-4)); //4
console.log(Math.round(4.3)); //4
console.log(Math.ceil(4.2)); //5
console.log(Math.floor(4.2)); // 4

console.log(Math.min(4, 3, 6, 8));
console.log(Math.max  (4, 3, 6, 8));

console.log(Math.random());
console.log((Math.random()*10) + 1);
console.log(Math.floor(Math.random()*10) + 1);

const min = 20
const max = 30

console.log(Math.floor(Math.random() * (max - min + 1)) + min)