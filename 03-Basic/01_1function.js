function sayMyName(){

    console.log("S ");
    console.log("U ");
    console.log("B ");
    console.log("O ");
    console.log("D "); 
    console.log("H ");
    
}
sayMyName() 

// method 1
function addTwoNum (num1, num2){
    console.log(num1 + num2);
}
const result = addTwoNum(2 , 4)
console.log("Result: ", result);

// method 2
function addTwoNum1 (num1, num2){
    let result1 = num1 + num2
    return result1
}
const result1 = addTwoNum1(2 , 4)
console.log("Result: ", result1);

// method 3
function addTwoNum1 (num1, num2){
    return num1 + num2
}
const result2 = addTwoNum1(2 , 4)
console.log("Result: ", result2);



function loginUserMsg(username){
    if(username === undefined){ //if(!usernmae){}
        console.log("Please Enter a Username");
        return 
    }
    return `${username} just logged in`
}
console.log(loginUserMsg("Subodh"))
console.log(loginUserMsg(" "))
console.log(loginUserMsg())