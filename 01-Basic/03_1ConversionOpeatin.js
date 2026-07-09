let score = 33
let bestScore = "100abc"
let nullScore = null
let undefineScore = undefined
console.log(typeof score); // Output: number
console.log(typeof(score)); // Output: number
console.log(typeof bestScore); // Output: string
console.log(typeof(bestScore)); // Output: string


let valueInNumber = Number(bestScore); // converting string to number
console.log(typeof valueInNumber); // Output: number
console.log(valueInNumber)//NaN
  

let valueInNumbers = Number(nullScore)//null
console.log(valueInNumbers)//o zero


let valueInNumbers1 = Number(undefineScore)//undefine
console.log(valueInNumbers1) //NaN


let isLoggedIn = 1
//let isLoggedIn = o       // false
//let isLoggedIn = " "     // false
//let isLoggedIn = Subodh" // true
let booleanIsloggedIn = Boolean(isLoggedIn)
console.log(booleanIsloggedIn);//true


let someNumber = 33

let stringNumber = String(someNumber)
console.log(stringNumber)
console.log(typeof stringNumber)



