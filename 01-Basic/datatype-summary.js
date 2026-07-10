//Data Type	

//Primitive Data Types  

// 1] Number	Stores integers and floating-point numbers	
let age = 25;

// 2] String	Stores text	
let name = "Alice";

// 3] Boolean	Represents true or false	
let isActive = true;

// 4] Undefined	Variable declared but not assigned a value	
let x;

// 5] Null	Represents an intentional absence of value	
let y = null;

// 6] BigInt	Stores very large integers	
//let big = 12345678901234567890n;

// 7] Symbol  Stores unique identifiers
let id1 = Symbol("id");

const id = Symbol("123")
const anotherId = Symbol("123")

console.log(id === anotherId);


//Reference(Non-Primitive Data Types)

//Array, Object, Function
const heros = ["s", "l", "v"]
let myObj ={
    name: "Subodh",
    age: 22,
}

const myFunction = function(){
    console.log("Hello World")
}

console.log(typeof big);
