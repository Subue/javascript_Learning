// array

const myArrDcrType = [0, 1, 2, 3, 4, 5]
console.log(myArrDcrType[1]);


const myArrDcrType1 = ["a", "ab", "abc"]
console.log(myArrDcrType1[2]);


const myArrDcrType2 = new Array(0, 1, 2, 3, 4, 5)
console.log(myArrDcrType2);


// Arrayy Methods

myArrDcrType.push(8)
myArrDcrType.push(16)
console.log(myArrDcrType);
myArrDcrType.pop()
console.log(myArrDcrType);


myArrDcrType.unshift(9)
console.log(myArrDcrType);


myArrDcrType.shift()
console.log(myArrDcrType);


console.log(myArrDcrType.includes(10));


console.log(myArrDcrType.indexOf(5));


const newArray = myArrDcrType.join()
console.log(myArrDcrType);
console.log(newArray)
console.log(typeof newArray)


//slice , splice

console.log("A", myArrDcrType);
const myn1 = myArrDcrType.slice(1, 3)
console.log(myn1);


console.log("B", myArrDcrType);
const myn2 = myArrDcrType.splice(1, 3)
console.log("c", myArrDcrType);
console.log(myn2);


